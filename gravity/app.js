/* ============================
   GRAVITY — App Controller
   Non-Custodial P2P Lending Aggregator
   ============================ */

const App = {

  // ---- State ----
  currentRoute: '/',
  filterToken: 'all',
  sortBy: 'newest',
  offerToken: 'ETH',
  offerDuration: 30,
  walletConnected: false,

  // ==========================================
  // ROUTER
  // ==========================================
  init() {
    window.addEventListener('hashchange', () => App.route());
    window.addEventListener('DOMContentLoaded', () => {
      App.route();
      App.setupMobileMenu();
      App.setupWalletButton();
    });

    // Handle case where DOMContentLoaded already fired
    if (document.readyState !== 'loading') {
      App.route();
      App.setupMobileMenu();
      App.setupWalletButton();
    }
  },

  route() {
    const hash = window.location.hash.slice(1) || '/';
    App.currentRoute = hash;

    const appEl = document.getElementById('app');
    let html = '';

    if (hash === '/' || hash === '') {
      html = Pages.landing();
    } else if (hash === '/board') {
      html = Pages.board();
    } else if (hash.startsWith('/loan/')) {
      const id = hash.split('/')[2];
      html = Pages.loanDetails(id);
    } else if (hash === '/create') {
      html = Pages.createOffer();
    } else if (hash === '/dashboard') {
      html = Pages.dashboard();
    } else if (hash === '/info') {
      html = Pages.info();
    } else if (hash === '/terms') {
      html = Legal.terms();
    } else if (hash === '/privacy') {
      html = Legal.privacy();
    } else if (hash === '/risk') {
      html = Legal.risk();
    } else {
      html = `
        <div class="page-enter max-w-3xl mx-auto px-4 py-20 text-center">
          <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
            <i data-lucide="compass" class="w-8 h-8 text-gray-500"></i>
          </div>
          <h2 class="text-xl font-bold text-white mb-2">Page Not Found</h2>
          <p class="text-gray-400 mb-6">The page you're looking for doesn't exist.</p>
          <a href="#/" class="btn-gradient px-6 py-2 text-sm"><span>Go Home</span></a>
        </div>
      `;
    }

    appEl.innerHTML = html;

    // Post-render tasks
    App.updateNavLinks();
    App.closeMobileMenu();
    App.reinitIcons();
    App.scrollToTop();
    App.animateStats();
    App.applyStagger();

    // Page-specific initialization
    if (hash === '/board') {
      App.applyFilters();
    } else if (hash === '/create') {
      App.updateOfferPreview();
    } else if (hash.startsWith('/loan/')) {
      const id = hash.split('/')[2];
      const offer = LOAN_OFFERS.find(o => o.id === parseInt(id));
      if (offer) {
        setTimeout(() => {
          Components.updateCalculator(
            offer.apyPercent, offer.durationDays,
            offer.token.symbol, offer.token.priceUSD,
            offer.collateralPercent
          );
        }, 100);
      }
    }
  },

  // ==========================================
  // NAVIGATION
  // ==========================================
  updateNavLinks() {
    const hash = window.location.hash.slice(1) || '/';
    let navRoute = hash;
    if (hash.startsWith('/loan/')) navRoute = '/board';
    if (['/terms', '/privacy', '/risk'].includes(hash)) navRoute = '/info';

    document.querySelectorAll('[data-nav]').forEach(link => {
      const isActive = link.dataset.nav === navRoute;
      link.classList.toggle('active', isActive);
    });
  },

  setupMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const menu = document.getElementById('mobileMenu');
        menu.classList.toggle('hidden');
      });
    }
  },

  closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.add('hidden');
  },

  // ==========================================
  // WALLET CONNECTION (Web3 + MetaMask)
  // ==========================================
  setupWalletButton() {
    const btn = document.getElementById('connectWalletBtn');
    if (btn) {
      btn.addEventListener('click', () => App.toggleWallet());
    }
  },

  async toggleWallet() {
    if (App.walletConnected) {
      Web3Layer.disconnect();
      App.walletConnected = false;
      App.updateWalletButton();
      App.hideNetworkIndicator();
      Utils.showToast('Wallet disconnected.', 'info');
      return;
    }

    const result = await Web3Layer.connect();

    if (result) {
      App.walletConnected = true;
      App.updateWalletButton();
      App.showNetworkIndicator(result.chainName);
      Utils.showToast('Wallet connected: ' + Web3Layer.shortenAddress(result.address), 'success');
    }
  },

  updateWalletButton() {
    const btn = document.getElementById('connectWalletBtn');
    if (!btn) return;

    if (App.walletConnected && Web3Layer.userAddress) {
      const short = Web3Layer.shortenAddress(Web3Layer.userAddress);
      btn.innerHTML = `
        <span class="flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-green-400"></span>
          <span class="font-mono text-xs">${short}</span>
        </span>
      `;
      btn.classList.add('!bg-green-500/10', '!border', '!border-green-500/30');
    } else {
      btn.innerHTML = `
        <span class="flex items-center gap-1.5">
          <i data-lucide="wallet" class="w-4 h-4"></i>
          Connect Wallet
        </span>
      `;
      btn.classList.remove('!bg-green-500/10', '!border', '!border-green-500/30');
    }
    try { lucide.createIcons({ nodes: [btn] }); } catch(e) {}
  },

  showNetworkIndicator(chainName) {
    const indicator = document.getElementById('networkIndicator');
    const nameEl = document.getElementById('networkName');
    if (indicator && nameEl) {
      nameEl.textContent = chainName;
      indicator.classList.remove('hidden');
      indicator.classList.add('flex');
    }
  },

  hideNetworkIndicator() {
    const indicator = document.getElementById('networkIndicator');
    if (indicator) {
      indicator.classList.add('hidden');
      indicator.classList.remove('flex');
    }
  },

  // ==========================================
  // UTILITY
  // ==========================================
  reinitIcons() {
    try {
      lucide.createIcons();
    } catch (e) {
      setTimeout(() => { try { lucide.createIcons(); } catch(e2) {} }, 200);
    }
  },

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.target);
            const prefix = el.dataset.prefix || '';
            const suffix = el.dataset.suffix || '';
            Utils.animateCountUp(el, target, 1500, prefix, suffix);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    statNumbers.forEach(el => observer.observe(el));
  },

  applyStagger() {
    ['#statsBar', '#howItWorks', '#features', '#loanGrid', '#dashboardStats', '#lenderPositions', '#borrowerPositions'].forEach(selector => {
      Utils.staggerChildren(selector, 80);
    });
  },

  // ==========================================
  // LOAN BOARD: Filters & Sort
  // ==========================================
  setTokenFilter(token) {
    App.filterToken = token;

    document.querySelectorAll('[data-filter-token]').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.filterToken === token);
    });

    App.applyFilters();
  },

  setSortBy(value) {
    App.sortBy = value;
    App.applyFilters();
  },

  resetFilters() {
    App.filterToken = 'all';
    App.sortBy = 'newest';

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'newest';

    const minInput = document.getElementById('minAmount');
    const maxInput = document.getElementById('maxAmount');
    if (minInput) minInput.value = '';
    if (maxInput) maxInput.value = '';

    document.querySelectorAll('[data-filter-token]').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.filterToken === 'all');
    });

    App.applyFilters();
  },

  applyFilters() {
    const minAmount = parseFloat(document.getElementById('minAmount')?.value) || 0;
    const maxAmount = parseFloat(document.getElementById('maxAmount')?.value) || Infinity;

    let filtered = LOAN_OFFERS.filter(offer => {
      if (App.filterToken !== 'all' && offer.token.symbol !== App.filterToken) return false;
      if (offer.amountUSD < minAmount) return false;
      if (offer.amountUSD > maxAmount) return false;
      return true;
    });

    switch (App.sortBy) {
      case 'newest':
        filtered.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'apy-low':
        filtered.sort((a, b) => a.apyPercent - b.apyPercent);
        break;
      case 'apy-high':
        filtered.sort((a, b) => b.apyPercent - a.apyPercent);
        break;
      case 'amount-high':
        filtered.sort((a, b) => b.amountUSD - a.amountUSD);
        break;
      case 'amount-low':
        filtered.sort((a, b) => a.amountUSD - b.amountUSD);
        break;
      case 'duration-short':
        filtered.sort((a, b) => a.durationDays - b.durationDays);
        break;
      case 'duration-long':
        filtered.sort((a, b) => b.durationDays - a.durationDays);
        break;
    }

    const grid = document.getElementById('loanGrid');
    const empty = document.getElementById('emptyState');
    const countEl = document.getElementById('resultsCount');

    if (filtered.length === 0) {
      grid.classList.add('hidden');
      empty.classList.remove('hidden');
    } else {
      grid.classList.remove('hidden');
      empty.classList.add('hidden');
      grid.innerHTML = filtered.map(offer => Components.loanCard(offer)).join('');
      Utils.staggerChildren('#loanGrid', 60);
    }

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${LOAN_OFFERS.length} offers`;
    }

    App.reinitIcons();
  },

  // ==========================================
  // LOAN DETAILS: Accept Loan
  // ==========================================
  acceptLoan(id) {
    const offer = LOAN_OFFERS.find(o => o.id === id);
    if (!offer) return;

    if (!App.walletConnected) {
      Utils.showToast('Please connect your wallet first.', 'error');
      return;
    }

    const { interest, total } = Utils.calculateRepayment(offer.amount, offer.apyPercent, offer.durationDays);

    Utils.showModal(
      'Confirm Loan',
      `
        <div class="space-y-3">
          <p>You are about to accept the following loan:</p>
          <div class="bg-white/5 rounded-xl p-4 space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Borrow</span>
              <span class="font-mono text-white">${Utils.formatCrypto(offer.amount, offer.token.symbol)}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Interest</span>
              <span class="font-mono text-yellow-400">${Utils.formatCrypto(interest, offer.token.symbol)}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Total Repayment</span>
              <span class="font-mono text-white font-bold">${Utils.formatCrypto(total, offer.token.symbol)}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Duration</span>
              <span class="text-white">${Utils.formatDuration(offer.durationDays)}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Collateral Required</span>
              <span class="font-mono text-accent-violet">${Utils.formatCrypto(offer.amount * (offer.collateralPercent / 100), offer.token.symbol)}</span>
            </div>
          </div>
          <div class="border border-yellow-500/20 bg-yellow-500/5 rounded-lg p-3">
            <p class="text-xs text-yellow-400/80">
              <strong>Non-custodial transaction:</strong> By confirming, you authorize the smart contract to
              lock your collateral and transfer the loan amount directly to your wallet. This is irreversible
              once confirmed on the blockchain.
            </p>
          </div>
          <p class="text-xs text-gray-500">By accepting, you agree to the <a href="#/terms" class="text-accent-violet hover:underline">Terms of Service</a> and acknowledge the <a href="#/risk" class="text-accent-violet hover:underline">Risk Disclosure</a>.</p>
        </div>
      `,
      `
        <button class="btn-glass px-5 py-2 text-sm" onclick="Utils.closeModal()"><span>Cancel</span></button>
        <button class="btn-gradient px-5 py-2 text-sm" onclick="App.confirmAcceptLoan(${id})"><span>Confirm & Sign</span></button>
      `
    );
  },

  async confirmAcceptLoan(id) {
    Utils.closeModal();

    if (Web3Layer.isDemoMode()) {
      Utils.showToast('Demo mode: Loan accepted! In production this signs a blockchain transaction.', 'success');
      setTimeout(() => { window.location.hash = '#/dashboard'; }, 1500);
      return;
    }

    const offer = LOAN_OFFERS.find(o => o.id === id);
    if (!offer) return;

    const collateralAmount = offer.amount * (offer.collateralPercent / 100);
    const result = await Web3Layer.acceptOffer(id, collateralAmount, offer.token.symbol);
    if (result) {
      setTimeout(() => { window.location.hash = '#/dashboard'; }, 1500);
    }
  },

  // ==========================================
  // CREATE OFFER: Form Logic
  // ==========================================
  selectOfferToken(symbol) {
    App.offerToken = symbol;

    document.querySelectorAll('[data-offer-token]').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.offerToken === symbol);
    });

    const label = document.getElementById('offerTokenLabel');
    if (label) label.textContent = symbol;

    App.updateOfferPreview();
  },

  selectDuration(days) {
    App.offerDuration = days;

    document.querySelectorAll('[data-duration]').forEach(chip => {
      chip.classList.toggle('active', parseInt(chip.dataset.duration) === days);
    });

    App.updateOfferPreview();
  },

  updateOfferPreview() {
    const token = TOKENS[App.offerToken];
    if (!token) return;

    const amount = parseFloat(document.getElementById('offerAmount')?.value) || 0;
    const apy = parseFloat(document.getElementById('offerAPY')?.value) || 8;
    const collateral = parseInt(document.getElementById('offerCollateral')?.value) || 150;
    const description = document.getElementById('offerDescription')?.value || '';

    const apyDisplay = document.getElementById('apyValue');
    if (apyDisplay) apyDisplay.textContent = apy.toFixed(1) + '%';

    const collateralDisplay = document.getElementById('collateralValue');
    if (collateralDisplay) collateralDisplay.textContent = collateral + '%';

    const usdDisplay = document.getElementById('offerAmountUSD');
    if (usdDisplay) usdDisplay.textContent = '\u2248 ' + Utils.formatUSD(amount * token.priceUSD);

    const previewOffer = {
      id: 0,
      lender: { name: 'You', avatar: '\uD83D\uDC64', totalLoans: 0, successRate: 100 },
      token: token,
      amount: amount,
      amountUSD: amount * token.priceUSD,
      apyPercent: apy,
      durationDays: App.offerDuration,
      collateralPercent: collateral,
      description: description || 'Your lending offer will appear like this on the board.',
      earlyRepaymentFee: 0,
      createdAt: new Date(),
      risk: Utils.getRiskLevel(apy, collateral),
    };

    const preview = document.getElementById('offerPreview');
    if (preview) {
      preview.innerHTML = Components.loanCard(previewOffer);
      App.reinitIcons();
    }
  },

  async submitOffer() {
    const amount = parseFloat(document.getElementById('offerAmount')?.value) || 0;

    if (amount <= 0) {
      Utils.showToast('Please enter a valid loan amount.', 'error');
      return;
    }

    if (!App.walletConnected) {
      Utils.showToast('Please connect your wallet first.', 'error');
      return;
    }

    if (Web3Layer.isDemoMode()) {
      Utils.showToast('Demo mode: Offer published! In production this creates an on-chain transaction.', 'success');
      setTimeout(() => { window.location.hash = '#/board'; }, 1500);
      return;
    }

    const token = TOKENS[App.offerToken];
    const apy = parseFloat(document.getElementById('offerAPY')?.value) || 8;
    const collateral = parseInt(document.getElementById('offerCollateral')?.value) || 150;
    const description = document.getElementById('offerDescription')?.value || '';

    const result = await Web3Layer.createOffer({
      loanToken: Web3Layer.TOKEN_ADDRESSES[App.offerToken] || App.offerToken,
      loanAmount: ethers.parseUnits(amount.toString(), token.decimals),
      apyBps: Math.round(apy * 100),
      durationSeconds: App.offerDuration * 86400,
      collateralBps: collateral * 100,
      collateralToken: Web3Layer.TOKEN_ADDRESSES[App.offerToken] || App.offerToken,
      description: description,
    });

    if (result) {
      setTimeout(() => { window.location.hash = '#/board'; }, 1500);
    }
  },

  // ==========================================
  // DASHBOARD: Tab Switching
  // ==========================================
  switchDashboardTab(tab) {
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    const lender = document.getElementById('tab-lender');
    const borrower = document.getElementById('tab-borrower');

    if (tab === 'lender') {
      lender.classList.remove('hidden');
      borrower.classList.add('hidden');
    } else {
      lender.classList.add('hidden');
      borrower.classList.remove('hidden');
    }
  },
};

// ---- Boot ----
App.init();
