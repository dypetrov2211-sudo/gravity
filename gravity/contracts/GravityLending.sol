// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title GravityLending
 * @notice Non-custodial P2P crypto lending aggregator.
 *         The protocol facilitates direct peer-to-peer loans secured by on-chain collateral.
 *         Gravity does NOT custody any funds — all assets flow directly between lender and borrower
 *         through this smart contract acting as a trustless escrow.
 *
 * @dev Architecture:
 *   1. Lender creates an Offer (funds stay in lender's wallet until accepted).
 *   2. Borrower accepts an Offer — lender's tokens are transferred to borrower,
 *      borrower's collateral is locked in the contract.
 *   3. Borrower repays principal + interest — collateral is released back.
 *   4. If borrower defaults (past deadline), lender can claim the collateral.
 *
 * Protocol fee: 0.3% on successful repayment, taken from interest.
 */
contract GravityLending is ReentrancyGuard, Ownable {
    using SafeERC20 for IERC20;

    // ─── Types ────────────────────────────────────────────────────────

    enum OfferStatus { Active, Funded, Repaid, Defaulted, Cancelled }

    struct Offer {
        // Lender
        address lender;
        address loanToken;          // ERC-20 token being lent
        uint256 loanAmount;         // Amount lent (in token decimals)
        // Terms
        uint256 apyBps;             // Annual interest rate in basis points (850 = 8.5%)
        uint256 durationSeconds;    // Loan duration
        uint256 collateralBps;      // Required collateral ratio in bps (15000 = 150%)
        address collateralToken;    // ERC-20 token used as collateral
        // State
        OfferStatus status;
        address borrower;
        uint256 collateralAmount;   // Actual collateral locked
        uint256 fundedAt;           // Timestamp when loan was funded
        uint256 repaymentAmount;    // Pre-computed total repayment (principal + interest)
        string  description;        // Optional lender note
    }

    // ─── Storage ──────────────────────────────────────────────────────

    uint256 public nextOfferId;
    mapping(uint256 => Offer) public offers;

    uint256 public protocolFeeBps = 30;        // 0.3%
    address public feeRecipient;

    uint256 public constant MAX_FEE_BPS = 100; // Max 1%
    uint256 public constant BPS = 10_000;

    // ─── Events ───────────────────────────────────────────────────────

    event OfferCreated(
        uint256 indexed offerId,
        address indexed lender,
        address loanToken,
        uint256 loanAmount,
        uint256 apyBps,
        uint256 durationSeconds
    );

    event OfferCancelled(uint256 indexed offerId);

    event LoanFunded(
        uint256 indexed offerId,
        address indexed borrower,
        uint256 collateralAmount,
        uint256 repaymentAmount
    );

    event LoanRepaid(
        uint256 indexed offerId,
        uint256 principalReturned,
        uint256 interestPaid,
        uint256 protocolFee
    );

    event CollateralClaimed(
        uint256 indexed offerId,
        address indexed lender,
        uint256 collateralAmount
    );

    event ProtocolFeeUpdated(uint256 newFeeBps);

    // ─── Constructor ──────────────────────────────────────────────────

    constructor(address _feeRecipient) Ownable(msg.sender) {
        require(_feeRecipient != address(0), "Invalid fee recipient");
        feeRecipient = _feeRecipient;
    }

    // ─── Lender: Create Offer ─────────────────────────────────────────

    /**
     * @notice Create a new lending offer. Funds remain in the lender's wallet
     *         and are only transferred when a borrower accepts.
     *         Lender must approve this contract for `loanAmount` of `loanToken`.
     */
    function createOffer(
        address _loanToken,
        uint256 _loanAmount,
        uint256 _apyBps,
        uint256 _durationSeconds,
        uint256 _collateralBps,
        address _collateralToken,
        string calldata _description
    ) external returns (uint256 offerId) {
        require(_loanToken != address(0), "Invalid loan token");
        require(_collateralToken != address(0), "Invalid collateral token");
        require(_loanAmount > 0, "Amount must be > 0");
        require(_durationSeconds >= 1 days, "Min duration 1 day");
        require(_durationSeconds <= 365 days, "Max duration 365 days");
        require(_apyBps > 0 && _apyBps <= 5000, "APY: 0.01%-50%");
        require(_collateralBps >= 11000, "Min collateral 110%");

        offerId = nextOfferId++;

        offers[offerId] = Offer({
            lender: msg.sender,
            loanToken: _loanToken,
            loanAmount: _loanAmount,
            apyBps: _apyBps,
            durationSeconds: _durationSeconds,
            collateralBps: _collateralBps,
            collateralToken: _collateralToken,
            status: OfferStatus.Active,
            borrower: address(0),
            collateralAmount: 0,
            fundedAt: 0,
            repaymentAmount: 0,
            description: _description
        });

        emit OfferCreated(offerId, msg.sender, _loanToken, _loanAmount, _apyBps, _durationSeconds);
    }

    /**
     * @notice Cancel an unfunded offer. Only the lender can cancel.
     */
    function cancelOffer(uint256 _offerId) external {
        Offer storage offer = offers[_offerId];
        require(msg.sender == offer.lender, "Not lender");
        require(offer.status == OfferStatus.Active, "Not active");

        offer.status = OfferStatus.Cancelled;
        emit OfferCancelled(_offerId);
    }

    // ─── Borrower: Accept Offer ───────────────────────────────────────

    /**
     * @notice Accept a lending offer.
     *   - Lender's `loanToken` is transferred from lender to borrower.
     *   - Borrower's `collateralToken` is locked in this contract.
     *
     * Requirements:
     *   - Lender must have approved this contract for `loanAmount`.
     *   - Borrower must have approved this contract for `collateralAmount`.
     */
    function acceptOffer(uint256 _offerId, uint256 _collateralAmount) external nonReentrant {
        Offer storage offer = offers[_offerId];
        require(offer.status == OfferStatus.Active, "Not active");
        require(msg.sender != offer.lender, "Lender cannot self-borrow");

        // Calculate minimum required collateral
        uint256 minCollateral = (offer.loanAmount * offer.collateralBps) / BPS;
        require(_collateralAmount >= minCollateral, "Insufficient collateral");

        // Calculate repayment = principal + interest
        uint256 interest = (offer.loanAmount * offer.apyBps * offer.durationSeconds) / (BPS * 365 days);
        uint256 repayment = offer.loanAmount + interest;

        // Update state before transfers (CEI pattern)
        offer.status = OfferStatus.Funded;
        offer.borrower = msg.sender;
        offer.collateralAmount = _collateralAmount;
        offer.fundedAt = block.timestamp;
        offer.repaymentAmount = repayment;

        // Transfer loan from lender -> borrower (non-custodial: direct flow)
        IERC20(offer.loanToken).safeTransferFrom(offer.lender, msg.sender, offer.loanAmount);

        // Lock collateral from borrower -> this contract (escrow only)
        IERC20(offer.collateralToken).safeTransferFrom(msg.sender, address(this), _collateralAmount);

        emit LoanFunded(_offerId, msg.sender, _collateralAmount, repayment);
    }

    // ─── Borrower: Repay Loan ─────────────────────────────────────────

    /**
     * @notice Repay the loan. Borrower sends `repaymentAmount` of loanToken to lender.
     *         Collateral is released back to borrower. Protocol fee is deducted from interest.
     */
    function repayLoan(uint256 _offerId) external nonReentrant {
        Offer storage offer = offers[_offerId];
        require(offer.status == OfferStatus.Funded, "Not funded");
        require(msg.sender == offer.borrower, "Not borrower");

        uint256 interest = offer.repaymentAmount - offer.loanAmount;
        uint256 fee = (interest * protocolFeeBps) / BPS;
        uint256 lenderReceives = offer.repaymentAmount - fee;

        // Update state
        offer.status = OfferStatus.Repaid;

        // Borrower repays lender (principal + interest - fee)
        IERC20(offer.loanToken).safeTransferFrom(msg.sender, offer.lender, lenderReceives);

        // Protocol fee
        if (fee > 0) {
            IERC20(offer.loanToken).safeTransferFrom(msg.sender, feeRecipient, fee);
        }

        // Release collateral back to borrower
        IERC20(offer.collateralToken).safeTransfer(msg.sender, offer.collateralAmount);

        emit LoanRepaid(_offerId, offer.loanAmount, interest, fee);
    }

    // ─── Lender: Claim Collateral (Default) ───────────────────────────

    /**
     * @notice If the loan deadline has passed and borrower has not repaid,
     *         the lender can claim the locked collateral.
     */
    function claimCollateral(uint256 _offerId) external nonReentrant {
        Offer storage offer = offers[_offerId];
        require(offer.status == OfferStatus.Funded, "Not funded");
        require(msg.sender == offer.lender, "Not lender");
        require(
            block.timestamp > offer.fundedAt + offer.durationSeconds,
            "Loan not yet expired"
        );

        offer.status = OfferStatus.Defaulted;

        // Transfer collateral to lender
        IERC20(offer.collateralToken).safeTransfer(offer.lender, offer.collateralAmount);

        emit CollateralClaimed(_offerId, offer.lender, offer.collateralAmount);
    }

    // ─── View Functions ───────────────────────────────────────────────

    function getOffer(uint256 _offerId) external view returns (Offer memory) {
        return offers[_offerId];
    }

    function getLoanDeadline(uint256 _offerId) external view returns (uint256) {
        Offer storage offer = offers[_offerId];
        if (offer.fundedAt == 0) return 0;
        return offer.fundedAt + offer.durationSeconds;
    }

    function isLoanExpired(uint256 _offerId) external view returns (bool) {
        Offer storage offer = offers[_offerId];
        if (offer.fundedAt == 0) return false;
        return block.timestamp > offer.fundedAt + offer.durationSeconds;
    }

    function getOfferCount() external view returns (uint256) {
        return nextOfferId;
    }

    // ─── Admin ────────────────────────────────────────────────────────

    function setProtocolFee(uint256 _feeBps) external onlyOwner {
        require(_feeBps <= MAX_FEE_BPS, "Fee too high");
        protocolFeeBps = _feeBps;
        emit ProtocolFeeUpdated(_feeBps);
    }

    function setFeeRecipient(address _recipient) external onlyOwner {
        require(_recipient != address(0), "Invalid address");
        feeRecipient = _recipient;
    }
}
