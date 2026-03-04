/* ============================
   GRAVITY — Web3 Integration
   Non-custodial P2P Lending Aggregator
   ============================ */

const Web3Layer = {

  // ─── State ───────────────────────────────────────────────────────
  provider: null,
  signer: null,
  contract: null,
  userAddress: null,
  chainId: null,
  isConnected: false,

  // ─── Configuration ───────────────────────────────────────────────

  // Deployed contract address (update after deployment)
  CONTRACT_ADDRESS: '0x0000000000000000000000000000000000000000',

  // Supported networks
  SUPPORTED_CHAINS: {
    1:     { name: 'Ethereum Mainnet', explorer: 'https://etherscan.io', rpc: 'https://eth.llamarpc.com' },
    11155111: { name: 'Sepolia Testnet', explorer: 'https://sepolia.etherscan.io', rpc: 'https://rpc.sepolia.org' },
    8453:  { name: 'Base', explorer: 'https://basescan.org', rpc: 'https://mainnet.base.org' },
    42161: { name: 'Arbitrum One', explorer: 'https://arbiscan.io', rpc: 'https://arb1.arbitrum.io/rpc' },
  },

  // Preferred chain (Sepolia for testing, Mainnet for production)
  PREFERRED_CHAIN_ID: 11155111,

  // ─── Contract ABI (minimal, matching GravityLending.sol) ────────
  CONTRACT_ABI: [
    // Read functions
    'function getOffer(uint256 offerId) view returns (tuple(address lender, address loanToken, uint256 loanAmount, uint256 apyBps, uint256 durationSeconds, uint256 collateralBps, address collateralToken, uint8 status, address borrower, uint256 collateralAmount, uint256 fundedAt, uint256 repaymentAmount, string description))',
    'function getOfferCount() view returns (uint256)',
    'function getLoanDeadline(uint256 offerId) view returns (uint256)',
    'function isLoanExpired(uint256 offerId) view returns (bool)',
    'function protocolFeeBps() view returns (uint256)',
    'function nextOfferId() view returns (uint256)',

    // Write functions
    'function createOffer(address loanToken, uint256 loanAmount, uint256 apyBps, uint256 durationSeconds, uint256 collateralBps, address collateralToken, string description) returns (uint256)',
    'function cancelOffer(uint256 offerId)',
    'function acceptOffer(uint256 offerId, uint256 collateralAmount)',
    'function repayLoan(uint256 offerId)',
    'function claimCollateral(uint256 offerId)',

    // Events
    'event OfferCreated(uint256 indexed offerId, address indexed lender, address loanToken, uint256 loanAmount, uint256 apyBps, uint256 durationSeconds)',
    'event LoanFunded(uint256 indexed offerId, address indexed borrower, uint256 collateralAmount, uint256 repaymentAmount)',
    'event LoanRepaid(uint256 indexed offerId, uint256 principalReturned, uint256 interestPaid, uint256 protocolFee)',
    'event CollateralClaimed(uint256 indexed offerId, address indexed lender, uint256 collateralAmount)',
    'event OfferCancelled(uint256 indexed offerId)',
  ],

  // ERC-20 minimal ABI for approvals and balances
  ERC20_ABI: [
    'function approve(address spender, uint256 amount) returns (bool)',
    'function allowance(address owner, address spender) view returns (uint256)',
    'function balanceOf(address account) view returns (uint256)',
    'function decimals() view returns (uint8)',
    'function symbol() view returns (string)',
    'function name() view returns (string)',
  ],

  // Known token addresses (Sepolia testnet — replace for mainnet)
  TOKEN_ADDRESSES: {
    // Sepolia testnet example addresses
    ETH:  '0x0000000000000000000000000000000000000000', // Use WETH
    WETH: '0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14',
    USDT: '0x7169D38820dfd117C3FA1f22a697dBA58d90BA06',
    USDC: '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238',
    DAI:  '0x68194a729C2450ad26072b3D33ADaCbcef39D574',
  },

  // ─── Wallet Connection ──────────────────────────────────────────

  /**
   * Connect to MetaMask or any injected Web3 provider.
   * Returns { address, chainId } on success.
   */
  async connect() {
    // Check if ethers is loaded
    if (typeof ethers === 'undefined') {
      Utils.showToast('ethers.js not loaded. Please refresh the page.', 'error');
      return null;
    }

    // Check for injected provider
    if (!window.ethereum) {
      Utils.showToast('No Web3 wallet detected. Please install MetaMask.', 'error');
      window.open('https://metamask.io/download/', '_blank');
      return null;
    }

    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      // Create provider and signer
      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      this.userAddress = accounts[0];

      // Get chain ID
      const network = await this.provider.getNetwork();
      this.chainId = Number(network.chainId);

      // Check if on supported network
      if (!this.SUPPORTED_CHAINS[this.chainId]) {
        Utils.showToast(`Unsupported network. Please switch to a supported chain.`, 'error');
        await this.switchChain(this.PREFERRED_CHAIN_ID);
        return null;
      }

      // Initialize contract instance
      if (this.CONTRACT_ADDRESS !== '0x0000000000000000000000000000000000000000') {
        this.contract = new ethers.Contract(
          this.CONTRACT_ADDRESS,
          this.CONTRACT_ABI,
          this.signer
        );
      }

      this.isConnected = true;

      // Setup listeners
      this._setupListeners();

      return {
        address: this.userAddress,
        chainId: this.chainId,
        chainName: this.SUPPORTED_CHAINS[this.chainId]?.name || 'Unknown',
      };

    } catch (err) {
      if (err.code === 4001) {
        Utils.showToast('Connection rejected by user.', 'error');
      } else {
        Utils.showToast('Failed to connect wallet: ' + err.message, 'error');
      }
      console.error('Web3 connect error:', err);
      return null;
    }
  },

  /**
   * Disconnect wallet (clear local state).
   */
  disconnect() {
    this.provider = null;
    this.signer = null;
    this.contract = null;
    this.userAddress = null;
    this.chainId = null;
    this.isConnected = false;
  },

  /**
   * Request MetaMask to switch to a specific chain.
   */
  async switchChain(chainId) {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x' + chainId.toString(16) }],
      });
      // Re-connect after switch
      return await this.connect();
    } catch (err) {
      if (err.code === 4902) {
        Utils.showToast('Network not added to wallet. Please add it manually.', 'error');
      } else {
        Utils.showToast('Failed to switch network.', 'error');
      }
      return null;
    }
  },

  // ─── Account Listeners ──────────────────────────────────────────

  _setupListeners() {
    if (!window.ethereum) return;

    window.ethereum.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        this.disconnect();
        App.walletConnected = false;
        App.updateWalletButton();
        Utils.showToast('Wallet disconnected.', 'info');
      } else {
        this.userAddress = accounts[0];
        App.updateWalletButton();
        Utils.showToast('Account changed: ' + this.shortenAddress(accounts[0]), 'info');
      }
    });

    window.ethereum.on('chainChanged', (chainIdHex) => {
      this.chainId = parseInt(chainIdHex, 16);
      if (!this.SUPPORTED_CHAINS[this.chainId]) {
        Utils.showToast('Switched to unsupported network. Some features may not work.', 'error');
      } else {
        Utils.showToast('Switched to ' + this.SUPPORTED_CHAINS[this.chainId].name, 'info');
      }
      // Reload to re-init with new chain
      window.location.reload();
    });
  },

  // ─── Contract Interactions ──────────────────────────────────────

  /**
   * Create a lending offer on-chain.
   */
  async createOffer(params) {
    this._requireConnected();
    this._requireContract();

    const {
      loanToken,
      loanAmount,
      apyBps,
      durationSeconds,
      collateralBps,
      collateralToken,
      description
    } = params;

    try {
      // Check lender has sufficient balance
      const tokenContract = new ethers.Contract(loanToken, this.ERC20_ABI, this.signer);
      const balance = await tokenContract.balanceOf(this.userAddress);

      if (balance < loanAmount) {
        Utils.showToast('Insufficient token balance to fund this offer.', 'error');
        return null;
      }

      // Ensure approval
      await this._ensureApproval(loanToken, loanAmount);

      // Send transaction
      const tx = await this.contract.createOffer(
        loanToken,
        loanAmount,
        apyBps,
        durationSeconds,
        collateralBps,
        collateralToken,
        description || ''
      );

      Utils.showToast('Transaction submitted. Waiting for confirmation...', 'info');
      const receipt = await tx.wait();

      // Parse OfferCreated event
      const iface = new ethers.Interface(this.CONTRACT_ABI);
      const log = receipt.logs.find(l => {
        try { return iface.parseLog(l)?.name === 'OfferCreated'; } catch { return false; }
      });

      const offerId = log ? iface.parseLog(log).args.offerId : null;

      Utils.showToast('Offer created successfully!', 'success');
      return { tx: receipt, offerId: offerId ? Number(offerId) : null };

    } catch (err) {
      this._handleTxError(err);
      return null;
    }
  },

  /**
   * Accept (fund) a loan offer as borrower.
   */
  async acceptOffer(offerId, collateralAmount, collateralToken) {
    this._requireConnected();
    this._requireContract();

    try {
      // Ensure borrower has approved collateral
      await this._ensureApproval(collateralToken, collateralAmount);

      const tx = await this.contract.acceptOffer(offerId, collateralAmount);
      Utils.showToast('Transaction submitted. Waiting for confirmation...', 'info');
      const receipt = await tx.wait();

      Utils.showToast('Loan accepted! Funds transferred to your wallet.', 'success');
      return { tx: receipt };

    } catch (err) {
      this._handleTxError(err);
      return null;
    }
  },

  /**
   * Repay a loan as borrower.
   */
  async repayLoan(offerId, repaymentAmount, loanToken) {
    this._requireConnected();
    this._requireContract();

    try {
      // Ensure borrower has approved repayment amount
      await this._ensureApproval(loanToken, repaymentAmount);

      const tx = await this.contract.repayLoan(offerId);
      Utils.showToast('Transaction submitted. Waiting for confirmation...', 'info');
      const receipt = await tx.wait();

      Utils.showToast('Loan repaid! Collateral released to your wallet.', 'success');
      return { tx: receipt };

    } catch (err) {
      this._handleTxError(err);
      return null;
    }
  },

  /**
   * Claim collateral after borrower default (lender only).
   */
  async claimCollateral(offerId) {
    this._requireConnected();
    this._requireContract();

    try {
      const tx = await this.contract.claimCollateral(offerId);
      Utils.showToast('Transaction submitted. Waiting for confirmation...', 'info');
      const receipt = await tx.wait();

      Utils.showToast('Collateral claimed successfully.', 'success');
      return { tx: receipt };

    } catch (err) {
      this._handleTxError(err);
      return null;
    }
  },

  /**
   * Cancel an unfunded offer (lender only).
   */
  async cancelOffer(offerId) {
    this._requireConnected();
    this._requireContract();

    try {
      const tx = await this.contract.cancelOffer(offerId);
      Utils.showToast('Cancelling offer...', 'info');
      const receipt = await tx.wait();

      Utils.showToast('Offer cancelled.', 'success');
      return { tx: receipt };

    } catch (err) {
      this._handleTxError(err);
      return null;
    }
  },

  // ─── Read Functions ─────────────────────────────────────────────

  /**
   * Fetch a single offer from the contract.
   */
  async getOffer(offerId) {
    this._requireContract();
    try {
      const offer = await this.contract.getOffer(offerId);
      return this._parseOffer(offerId, offer);
    } catch (err) {
      console.error('getOffer error:', err);
      return null;
    }
  },

  /**
   * Fetch all active offers from the contract.
   */
  async getAllOffers() {
    this._requireContract();
    try {
      const count = await this.contract.getOfferCount();
      const offers = [];
      for (let i = 0; i < Number(count); i++) {
        const offer = await this.contract.getOffer(i);
        const parsed = this._parseOffer(i, offer);
        if (parsed.status === 0) { // Active only
          offers.push(parsed);
        }
      }
      return offers;
    } catch (err) {
      console.error('getAllOffers error:', err);
      return [];
    }
  },

  /**
   * Get user's positions (as lender and borrower).
   */
  async getUserPositions(address) {
    this._requireContract();
    const addr = address || this.userAddress;
    try {
      const count = await this.contract.getOfferCount();
      const asLender = [];
      const asBorrower = [];

      for (let i = 0; i < Number(count); i++) {
        const offer = await this.contract.getOffer(i);
        const parsed = this._parseOffer(i, offer);

        if (parsed.lender.toLowerCase() === addr.toLowerCase()) {
          asLender.push(parsed);
        }
        if (parsed.borrower && parsed.borrower.toLowerCase() === addr.toLowerCase()) {
          asBorrower.push(parsed);
        }
      }

      return { asLender, asBorrower };
    } catch (err) {
      console.error('getUserPositions error:', err);
      return { asLender: [], asBorrower: [] };
    }
  },

  /**
   * Get ERC-20 token balance for the connected user.
   */
  async getTokenBalance(tokenAddress) {
    this._requireConnected();
    try {
      const tokenContract = new ethers.Contract(tokenAddress, this.ERC20_ABI, this.provider);
      const balance = await tokenContract.balanceOf(this.userAddress);
      const decimals = await tokenContract.decimals();
      return ethers.formatUnits(balance, decimals);
    } catch (err) {
      console.error('getTokenBalance error:', err);
      return '0';
    }
  },

  // ─── Internal Helpers ───────────────────────────────────────────

  /**
   * Ensure token approval for the contract.
   */
  async _ensureApproval(tokenAddress, amount) {
    const tokenContract = new ethers.Contract(tokenAddress, this.ERC20_ABI, this.signer);
    const currentAllowance = await tokenContract.allowance(this.userAddress, this.CONTRACT_ADDRESS);

    if (currentAllowance < amount) {
      Utils.showToast('Requesting token approval...', 'info');
      const tx = await tokenContract.approve(this.CONTRACT_ADDRESS, amount);
      await tx.wait();
      Utils.showToast('Token approved.', 'success');
    }
  },

  /**
   * Parse raw contract offer into a friendly object.
   */
  _parseOffer(id, raw) {
    return {
      id: id,
      lender: raw.lender || raw[0],
      loanToken: raw.loanToken || raw[1],
      loanAmount: raw.loanAmount || raw[2],
      apyBps: Number(raw.apyBps || raw[3]),
      durationSeconds: Number(raw.durationSeconds || raw[4]),
      collateralBps: Number(raw.collateralBps || raw[5]),
      collateralToken: raw.collateralToken || raw[6],
      status: Number(raw.status ?? raw[7]),
      borrower: raw.borrower || raw[8],
      collateralAmount: raw.collateralAmount || raw[9],
      fundedAt: Number(raw.fundedAt || raw[10]),
      repaymentAmount: raw.repaymentAmount || raw[11],
      description: raw.description || raw[12] || '',
    };
  },

  _requireConnected() {
    if (!this.isConnected || !this.signer) {
      throw new Error('Wallet not connected');
    }
  },

  _requireContract() {
    if (!this.contract) {
      // In demo mode, we don't throw — we let mock data handle it
      if (this.CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000') {
        return; // Demo mode
      }
      throw new Error('Contract not initialized');
    }
  },

  _handleTxError(err) {
    if (err.code === 'ACTION_REJECTED' || err.code === 4001) {
      Utils.showToast('Transaction rejected by user.', 'error');
    } else if (err.reason) {
      Utils.showToast('Transaction failed: ' + err.reason, 'error');
    } else {
      Utils.showToast('Transaction failed. Check console for details.', 'error');
    }
    console.error('Transaction error:', err);
  },

  // ─── Utility ────────────────────────────────────────────────────

  shortenAddress(address) {
    if (!address) return '';
    return address.slice(0, 6) + '...' + address.slice(-4);
  },

  getExplorerUrl(txHash) {
    const chain = this.SUPPORTED_CHAINS[this.chainId];
    if (!chain) return '#';
    return `${chain.explorer}/tx/${txHash}`;
  },

  getExplorerAddressUrl(address) {
    const chain = this.SUPPORTED_CHAINS[this.chainId];
    if (!chain) return '#';
    return `${chain.explorer}/address/${address}`;
  },

  /**
   * Check if we're in demo mode (no contract deployed).
   */
  isDemoMode() {
    return this.CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000';
  },
};
