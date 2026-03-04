/* ============================
   GRAVITY — Page Renderers
   ============================ */

const Pages = {

  // ==========================================
  // LANDING PAGE (/)
  // ==========================================
  landing() {
    return `
      <div class="page-enter">
        <!-- Hero Section -->
        <section class="relative min-h-[85vh] flex items-center justify-center text-center px-4 overflow-hidden">
          <!-- Floating particles -->
          <div class="absolute inset-0 pointer-events-none">
            <div class="absolute top-20 left-[10%] w-2 h-2 bg-accent-violet/40 rounded-full" style="animation: particle-float 8s ease-in-out infinite"></div>
            <div class="absolute top-40 right-[15%] w-1.5 h-1.5 bg-accent-cyan/40 rounded-full" style="animation: particle-float 10s ease-in-out infinite 1s"></div>
            <div class="absolute bottom-32 left-[20%] w-1 h-1 bg-accent-pink/40 rounded-full" style="animation: particle-float 7s ease-in-out infinite 2s"></div>
            <div class="absolute top-60 right-[30%] w-2.5 h-2.5 bg-accent-violet/30 rounded-full" style="animation: particle-float 12s ease-in-out infinite 0.5s"></div>
            <div class="absolute bottom-48 right-[10%] w-1.5 h-1.5 bg-accent-cyan/30 rounded-full" style="animation: particle-float 9s ease-in-out infinite 3s"></div>
          </div>

          <div class="relative max-w-4xl mx-auto">
            <div class="mb-6">
              <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-accent-violet/10 text-accent-violet border border-accent-violet/20">
                <span class="w-1.5 h-1.5 rounded-full bg-accent-violet animate-pulse"></span>
                Non-Custodial P2P Lending Aggregator
              </span>
            </div>

            <h1 class="text-5xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tight">
              <span class="gradient-text">GRAVITY</span>
            </h1>

            <p class="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              Non-custodial P2P crypto lending aggregator.<br class="hidden sm:block" />
              <span class="text-white font-medium">No middlemen. No custody.</span> Pure gravitational pull between lenders and borrowers.
            </p>

            <div class="flex items-center justify-center gap-6 mb-10 text-xs text-gray-500">
              <span class="flex items-center gap-1.5"><i data-lucide="shield-check" class="w-3.5 h-3.5 text-green-400"></i> Non-Custodial</span>
              <span class="flex items-center gap-1.5"><i data-lucide="lock" class="w-3.5 h-3.5 text-accent-violet"></i> Smart Contract Escrow</span>
              <span class="flex items-center gap-1.5"><i data-lucide="scan" class="w-3.5 h-3.5 text-accent-cyan"></i> Audited</span>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#/board" class="btn-gradient px-8 py-3.5 text-base">
                <span class="flex items-center gap-2">
                  <i data-lucide="search" class="w-5 h-5"></i>
                  Browse Loans
                </span>
              </a>
              <a href="#/create" class="btn-glass px-8 py-3.5 text-base">
                <span class="flex items-center gap-2">
                  <i data-lucide="plus" class="w-5 h-5"></i>
                  Start Lending
                </span>
              </a>
            </div>
          </div>
        </section>

        <!-- Stats Bar -->
        <section class="max-w-5xl mx-auto px-4 -mt-12 mb-20">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3" id="statsBar">
            ${Components.statPill('trending-up', 'Total Volume', PLATFORM_STATS.totalVolume, '$', '')}
            ${Components.statPill('handshake', 'Active Loans', PLATFORM_STATS.activeLoans, '', '')}
            ${Components.statPill('users', 'Total Users', PLATFORM_STATS.totalUsers, '', '')}
            ${Components.statPill('percent', 'Avg APY', PLATFORM_STATS.avgAPY, '', '%')}
          </div>
        </section>

        <!-- How It Works -->
        <section class="max-w-5xl mx-auto px-4 mb-20">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-white mb-3">How It Works</h2>
            <p class="text-gray-400">Three simple steps to start lending or borrowing crypto</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8" id="howItWorks">
            ${Components.stepCard(1, 'search', 'Browse Offers', 'Explore the loan board with dozens of offers from verified lenders. Filter by token, APY, duration and amount.')}
            ${Components.stepCard(2, 'file-check', 'Accept Terms', 'Found the right deal? Review the loan terms, collateral requirements, and risk level. Accept when you\'re ready.')}
            ${Components.stepCard(3, 'shield-check', 'Smart Contract', 'A smart contract locks the terms on-chain. Funds are transferred automatically. No middlemen, no trust needed.')}
          </div>
        </section>

        <!-- Features -->
        <section class="max-w-5xl mx-auto px-4 mb-20">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-white mb-3">Why Gravity?</h2>
            <p class="text-gray-400">Built for the next generation of DeFi users</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="features">
            ${Components.featureCard('shield-off', 'Non-Custodial', 'Your funds, your control. We never hold, manage, or have access to your assets. Everything stays in your wallet or smart contracts.')}
            ${Components.featureCard('zap', 'Low Fees', 'Only 0.3% protocol fee on interest. No hidden charges. Most of the value stays between lender and borrower.')}
            ${Components.featureCard('sliders-horizontal', 'Flexible Terms', 'Set your own rates, duration, and collateral. Every deal is peer-to-peer and fully customizable.')}
            ${Components.featureCard('scan', 'Audited Contracts', 'Open-source smart contracts audited by leading security firms. Collateral locked in transparent on-chain escrow.')}
          </div>
        </section>

        <!-- Bottom CTA -->
        <section class="max-w-3xl mx-auto px-4 mb-20 text-center">
          <div class="glass-card p-10">
            <h2 class="text-2xl font-bold text-white mb-3">Ready to Start?</h2>
            <p class="text-gray-400 mb-6">Join thousands of users already lending and borrowing on Gravity.</p>
            <div class="flex items-center justify-center gap-4 mb-6 text-xs text-gray-500">
              <span class="flex items-center gap-1.5"><i data-lucide="shield-check" class="w-3.5 h-3.5 text-green-400"></i> Non-Custodial</span>
              <span class="flex items-center gap-1.5"><i data-lucide="lock" class="w-3.5 h-3.5 text-accent-violet"></i> No KYC Required</span>
              <span class="flex items-center gap-1.5"><i data-lucide="wallet" class="w-3.5 h-3.5 text-accent-cyan"></i> Connect & Go</span>
            </div>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#/board" class="btn-gradient px-8 py-3">
                <span>Explore Loan Board</span>
              </a>
              <a href="#/info" class="btn-glass px-8 py-3">
                <span>Learn More</span>
              </a>
            </div>
            <p class="text-[10px] text-gray-600 mt-6 max-w-md mx-auto leading-relaxed">
              By using GRAVITY you agree to our <a href="#/terms" class="text-gray-500 hover:text-gray-300 underline">Terms of Service</a>.
              This is not financial advice. Read the <a href="#/risk" class="text-gray-500 hover:text-gray-300 underline">Risk Disclosure</a>.
            </p>
          </div>
        </section>
      </div>
    `;
  },

  // ==========================================
  // LOAN BOARD (/board)
  // ==========================================
  board() {
    return `
      <div class="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-white mb-2">Loan Board</h1>
          <p class="text-gray-400">Browse available lending offers and find the best deal for you.</p>
        </div>

        <!-- Filter Bar -->
        ${Components.filterBar()}

        <!-- Results count -->
        <div class="flex items-center justify-between mb-4">
          <span id="resultsCount" class="text-sm text-gray-400">Showing ${LOAN_OFFERS.length} offers</span>
        </div>

        <!-- Loan Cards Grid -->
        <div id="loanGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${LOAN_OFFERS.map(offer => Components.loanCard(offer)).join('')}
        </div>

        <!-- Empty State -->
        <div id="emptyState" class="hidden text-center py-20">
          <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
            <i data-lucide="search-x" class="w-8 h-8 text-gray-500"></i>
          </div>
          <h3 class="text-lg font-semibold text-white mb-2">No offers found</h3>
          <p class="text-gray-400 text-sm mb-6">Try adjusting your filters or browse all offers.</p>
          <button class="btn-glass px-6 py-2 text-sm" onclick="App.resetFilters()">
            <span>Reset Filters</span>
          </button>
        </div>
      </div>
    `;
  },

  // ==========================================
  // LOAN DETAILS (/loan/:id)
  // ==========================================
  loanDetails(id) {
    const offer = LOAN_OFFERS.find(o => o.id === parseInt(id));
    if (!offer) {
      return `
        <div class="page-enter max-w-3xl mx-auto px-4 py-20 text-center">
          <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
            <i data-lucide="alert-circle" class="w-8 h-8 text-gray-500"></i>
          </div>
          <h2 class="text-xl font-bold text-white mb-2">Loan Not Found</h2>
          <p class="text-gray-400 mb-6">This offer doesn't exist or has been removed.</p>
          <a href="#/board" class="btn-gradient px-6 py-2 text-sm"><span>Back to Board</span></a>
        </div>
      `;
    }

    const { interest, total } = Utils.calculateRepayment(offer.amount, offer.apyPercent, offer.durationDays);

    return `
      <div class="page-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Back button -->
        <a href="#/board" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-6">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
          Back to Board
        </a>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Main Content (2 cols) -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Header Card -->
            <div class="glass-card p-6">
              <div class="flex items-start justify-between mb-6">
                <div class="flex items-center gap-4">
                  ${Components.tokenIcon(offer.token, 'lg')}
                  <div>
                    <h1 class="text-2xl font-bold text-white">
                      ${Utils.formatCrypto(offer.amount, offer.token.symbol)}
                    </h1>
                    <div class="text-gray-400">${Utils.formatUSD(offer.amountUSD)}</div>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  ${Components.riskBadge(offer.risk)}
                </div>
              </div>

              <p class="text-gray-300 text-sm mb-6">${offer.description}</p>

              <!-- Terms Grid -->
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div class="bg-white/5 rounded-xl p-4">
                  <div class="text-xs text-gray-500 mb-1">Interest Rate</div>
                  <div class="font-mono font-bold text-lg ${offer.apyPercent > 15 ? 'text-red-400' : offer.apyPercent > 10 ? 'text-yellow-400' : 'text-green-400'}">
                    ${Utils.formatPercent(offer.apyPercent)} <span class="text-xs font-normal text-gray-400">APY</span>
                  </div>
                </div>
                <div class="bg-white/5 rounded-xl p-4">
                  <div class="text-xs text-gray-500 mb-1">Duration</div>
                  <div class="font-mono font-bold text-lg text-white">${Utils.formatDuration(offer.durationDays)}</div>
                </div>
                <div class="bg-white/5 rounded-xl p-4">
                  <div class="text-xs text-gray-500 mb-1">Collateral</div>
                  <div class="font-mono font-bold text-lg text-white">${offer.collateralPercent}%</div>
                </div>
                <div class="bg-white/5 rounded-xl p-4">
                  <div class="text-xs text-gray-500 mb-1">Total Interest</div>
                  <div class="font-mono font-bold text-yellow-400">${Utils.formatCrypto(interest, offer.token.symbol)}</div>
                </div>
                <div class="bg-white/5 rounded-xl p-4">
                  <div class="text-xs text-gray-500 mb-1">Total Repayment</div>
                  <div class="font-mono font-bold text-white">${Utils.formatCrypto(total, offer.token.symbol)}</div>
                </div>
                <div class="bg-white/5 rounded-xl p-4">
                  <div class="text-xs text-gray-500 mb-1">Early Repayment Fee</div>
                  <div class="font-mono font-bold text-white">${offer.earlyRepaymentFee > 0 ? offer.earlyRepaymentFee + '%' : 'None'}</div>
                </div>
              </div>
            </div>

            <!-- Lender Info -->
            <div class="glass-card p-6">
              <h3 class="font-semibold text-white mb-4 flex items-center gap-2">
                <i data-lucide="user" class="w-5 h-5 text-accent-violet"></i>
                Lender Profile
              </h3>
              <div class="flex items-center gap-4">
                <div class="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-3xl">
                  ${offer.lender.avatar}
                </div>
                <div class="flex-1">
                  <div class="font-semibold text-white text-lg">${offer.lender.name}</div>
                  <div class="flex items-center gap-4 mt-1">
                    <span class="text-sm text-gray-400">
                      <i data-lucide="check-circle" class="w-3.5 h-3.5 inline-block mr-1 text-green-400"></i>
                      ${offer.lender.totalLoans} loans issued
                    </span>
                    <span class="text-sm text-gray-400">
                      <i data-lucide="star" class="w-3.5 h-3.5 inline-block mr-1 text-yellow-400"></i>
                      ${offer.lender.successRate}% success rate
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Non-custodial notice -->
            <div class="border border-accent-violet/20 bg-accent-violet/5 rounded-2xl p-4">
              <div class="flex items-start gap-3">
                <i data-lucide="shield-check" class="w-5 h-5 text-accent-violet flex-shrink-0 mt-0.5"></i>
                <div class="text-xs text-gray-400 leading-relaxed">
                  <strong class="text-gray-300">Non-custodial transaction.</strong>
                  GRAVITY does not hold or control funds. If you accept this loan, the smart contract will lock your collateral in on-chain escrow
                  and transfer the loan amount directly from the lender to your wallet. All terms are enforced by the smart contract.
                </div>
              </div>
            </div>

            <!-- Disclaimer -->
            <div class="glass-card p-6">
              <div class="accordion-header px-0 pt-0" onclick="Components.toggleAccordion('disclaimer')">
                <h3 class="font-semibold text-white flex items-center gap-2">
                  <i data-lucide="alert-triangle" class="w-5 h-5 text-yellow-400"></i>
                  Risk Disclaimer
                </h3>
                <i data-lucide="chevron-down" class="w-4 h-4 text-gray-400 accordion-arrow" id="faq-arrow-disclaimer"></i>
              </div>
              <div class="accordion-content" id="faq-content-disclaimer">
                <div class="space-y-3 text-sm text-gray-400 pt-2">
                  <p>Crypto lending involves significant risk. The value of collateral can decrease rapidly due to market volatility.</p>
                  <p>Smart contracts, while audited, may contain undiscovered vulnerabilities. Only lend or borrow amounts you can afford to lose.</p>
                  <p>Past lender performance does not guarantee future results. Always do your own research (DYOR) before entering any lending agreement.</p>
                  <p>GRAVITY is a non-custodial protocol and does not custody, hold, or manage user funds. All transactions are executed via audited smart contracts on-chain.</p>
                  <p class="text-xs">Please review the <a href="#/terms" class="text-accent-violet hover:underline">Terms of Service</a> and <a href="#/risk" class="text-accent-violet hover:underline">Risk Disclosure</a> before proceeding.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar (1 col) -->
          <div class="space-y-6">
            <!-- Calculator -->
            ${Components.loanCalculator(offer)}

            <!-- Accept Button -->
            <button class="btn-gradient w-full py-4 text-base" onclick="App.acceptLoan(${offer.id})">
              <span class="flex items-center justify-center gap-2">
                <i data-lucide="check" class="w-5 h-5"></i>
                Accept Loan
              </span>
            </button>

            <!-- Offer Meta -->
            <div class="glass-card p-4">
              <div class="space-y-3 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-400">Offer ID</span>
                  <span class="font-mono text-gray-300">#${offer.id.toString().padStart(4, '0')}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Posted</span>
                  <span class="text-gray-300">${Utils.timeAgo(offer.createdAt)}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Network</span>
                  <span class="text-gray-300">Ethereum</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================
  // CREATE OFFER (/create)
  // ==========================================
  createOffer() {
    return `
      <div class="page-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-white mb-2">Create Offer</h1>
          <p class="text-gray-400">Set your terms and publish a lending offer to the board.</p>
        </div>

        <!-- Non-custodial notice -->
        <div class="border border-accent-violet/20 bg-accent-violet/5 rounded-2xl p-4 mb-6">
          <div class="flex items-start gap-3">
            <i data-lucide="shield-check" class="w-5 h-5 text-accent-violet flex-shrink-0 mt-0.5"></i>
            <div class="text-sm text-gray-400 leading-relaxed">
              <strong class="text-gray-300">Non-custodial lending.</strong>
              Your funds remain in your wallet until a borrower accepts. The smart contract will then facilitate a direct transfer
              to the borrower and lock their collateral in on-chain escrow. GRAVITY never holds or controls your assets.
              <span class="text-xs text-gray-500 block mt-1">By creating an offer you agree to the <a href="#/terms" class="text-accent-violet hover:underline">Terms of Service</a>.</span>
            </div>
          </div>
        </div>

        ${Components.createOfferForm()}
      </div>
    `;
  },

  // ==========================================
  // DASHBOARD (/dashboard)
  // ==========================================
  dashboard() {
    const lenderPositions = USER_POSITIONS.asLender;
    const borrowerPositions = USER_POSITIONS.asBorrower;
    const activeCount = [...lenderPositions, ...borrowerPositions].filter(p => p.status === 'active').length;

    // Calculate totals
    const totalLent = lenderPositions.reduce((sum, p) => {
      return sum + p.amountLent * p.loanOffer.token.priceUSD;
    }, 0);
    const totalBorrowed = borrowerPositions.reduce((sum, p) => {
      return sum + p.amountBorrowed * p.loanOffer.token.priceUSD;
    }, 0);

    return `
      <div class="page-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p class="text-gray-400">Track your lending and borrowing positions.</p>
        </div>

        <!-- Stats Overview -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8" id="dashboardStats">
          <div class="glass-card p-5 stagger-item">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                <i data-lucide="trending-up" class="w-5 h-5 text-green-400"></i>
              </div>
              <span class="text-sm text-gray-400">Total Lent</span>
            </div>
            <div class="font-mono font-bold text-2xl text-white stat-number" data-target="${Math.round(totalLent)}" data-prefix="$">$0</div>
          </div>

          <div class="glass-card p-5 stagger-item">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                <i data-lucide="trending-down" class="w-5 h-5 text-cyan-400"></i>
              </div>
              <span class="text-sm text-gray-400">Total Borrowed</span>
            </div>
            <div class="font-mono font-bold text-2xl text-white stat-number" data-target="${Math.round(totalBorrowed)}" data-prefix="$">$0</div>
          </div>

          <div class="glass-card p-5 stagger-item">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-accent-violet/10 flex items-center justify-center">
                <i data-lucide="activity" class="w-5 h-5 text-accent-violet"></i>
              </div>
              <span class="text-sm text-gray-400">Active Deals</span>
            </div>
            <div class="font-mono font-bold text-2xl text-white stat-number" data-target="${activeCount}">0</div>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex border-b border-white/5 mb-6">
          <button class="tab-btn active" data-tab="lender" onclick="App.switchDashboardTab('lender')">
            My Offers (${lenderPositions.length})
          </button>
          <button class="tab-btn" data-tab="borrower" onclick="App.switchDashboardTab('borrower')">
            My Loans (${borrowerPositions.length})
          </button>
        </div>

        <!-- Tab Content: Lender -->
        <div id="tab-lender">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8" id="lenderPositions">
            ${lenderPositions.map(p => Components.positionCard(p)).join('')}
          </div>
        </div>

        <!-- Tab Content: Borrower -->
        <div id="tab-borrower" class="hidden">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8" id="borrowerPositions">
            ${borrowerPositions.map(p => Components.positionCard(p)).join('')}
          </div>
        </div>

        <!-- Activity Chart -->
        <div class="glass-card p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-white flex items-center gap-2">
              <i data-lucide="bar-chart-3" class="w-5 h-5 text-accent-violet"></i>
              Activity Overview
            </h3>
            <div class="flex items-center gap-4 text-xs">
              <span class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-accent-violet"></span>
                Lending
              </span>
              <span class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-accent-cyan"></span>
                Borrowing
              </span>
            </div>
          </div>
          ${Components.areaChart(ACTIVITY_CHART_DATA)}
        </div>
      </div>
    `;
  },

  // ==========================================
  // INFO & DISCLAIMERS (/info)
  // ==========================================
  info() {
    const faqs = [
      {
        q: 'What is Gravity?',
        a: 'Gravity is a <strong class="text-white">non-custodial</strong> peer-to-peer crypto lending aggregator. It connects lenders and borrowers directly through audited smart contracts — without intermediaries, custodians, or centralized control over funds. The protocol never holds, manages, or has access to your assets at any point.'
      },
      {
        q: 'What does "non-custodial" mean?',
        a: 'Non-custodial means that Gravity <strong class="text-white">never takes custody of your funds</strong>. Your assets remain in your own wallet or locked in transparent, audited smart contracts — never on our servers or in our accounts. You retain full control and ownership at all times. Only you can authorize transactions through your connected wallet.'
      },
      {
        q: 'How does the lending process work?',
        a: 'Lenders create offers specifying the token, amount, interest rate, duration, and collateral requirements. Borrowers browse these offers, select one that fits their needs, and accept the terms. A smart contract then automatically manages the loan — locking collateral in on-chain escrow, facilitating direct fund transfers between parties, and handling repayment. At no point does Gravity hold or route the funds.'
      },
      {
        q: 'What happens if a borrower doesn\'t repay?',
        a: 'If a borrower fails to repay by the loan deadline, the smart contract automatically releases the locked collateral to the lender as compensation. This process is entirely automated and trustless — no manual intervention from Gravity is needed or possible. Collateral ratios are typically above 100% to protect lenders from price volatility.'
      },
      {
        q: 'What is the Health Factor?',
        a: 'The Health Factor represents the safety of your loan position relative to the collateral. A value above 1.5 is considered safe (green), between 1.2-1.5 requires attention (yellow), and below 1.2 means the position is at risk of liquidation (red). Monitor your Health Factor regularly in the Dashboard.'
      },
      {
        q: 'Are there any platform fees?',
        a: 'Gravity charges a minimal 0.3% protocol fee on interest from successfully completed loans. There are no fees for creating offers, browsing, or connecting your wallet. Gas fees for on-chain transactions are paid separately to the blockchain network. The protocol fee is collected by the smart contract, not by a central entity.'
      },
      {
        q: 'Which cryptocurrencies are supported?',
        a: 'Currently, Gravity supports ETH (Ethereum), BTC (Bitcoin via wrapped), USDT (Tether), DAI (MakerDAO), SOL (Solana), and AVAX (Avalanche). Additional assets may be added through community governance proposals.'
      },
      {
        q: 'Is my money safe?',
        a: 'Gravity smart contracts are audited by leading security firms. However, DeFi inherently carries risks including smart contract vulnerabilities, market volatility, and liquidation risk. As a non-custodial protocol, your security also depends on your own wallet security practices. Never invest more than you can afford to lose. Please review our <a href="#/risk" class="text-accent-violet hover:underline">Risk Disclosure</a> for a comprehensive overview of all risks.'
      },
      {
        q: 'Do I need to register or provide KYC?',
        a: 'No. Gravity is a decentralized, non-custodial protocol. You only need a Web3 wallet (such as MetaMask) to interact with the platform. No personal data, email, or identity verification is required. Your wallet address is your identity on the protocol.'
      },
    ];

    return `
      <div class="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-white mb-2">Information & Disclaimers</h1>
          <p class="text-gray-400">Everything you need to know about using Gravity.</p>
        </div>

        <!-- Risk Warning -->
        <div class="border border-yellow-500/30 bg-yellow-500/5 rounded-2xl p-6 mb-8">
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
              <i data-lucide="alert-triangle" class="w-5 h-5 text-yellow-400"></i>
            </div>
            <div>
              <h3 class="font-semibold text-yellow-400 mb-2">Risk Warning</h3>
              <p class="text-sm text-gray-300 leading-relaxed">
                Cryptocurrency lending and borrowing involves substantial risk of loss. The value of digital assets can fluctuate significantly.
                Smart contracts may contain vulnerabilities. You could lose some or all of your invested capital.
                <strong class="text-white">Only participate with funds you can afford to lose.</strong>
                This platform does not provide financial advice.
              </p>
            </div>
          </div>
        </div>

        <!-- How Smart Contracts Work -->
        <div class="glass-card p-6 mb-8">
          <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <i data-lucide="file-code" class="w-6 h-6 text-accent-violet"></i>
            How Smart Contracts Work
          </h2>

          <div class="space-y-4">
            <div class="flex items-start gap-4">
              <div class="w-8 h-8 rounded-lg bg-accent-violet/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-accent-violet">1</div>
              <div>
                <h4 class="font-medium text-white mb-1">Offer Creation</h4>
                <p class="text-sm text-gray-400">When a lender creates an offer, the smart contract records the terms (amount, rate, duration, collateral requirements) on the blockchain. Funds remain in the lender's wallet until a borrower accepts.</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-8 h-8 rounded-lg bg-accent-violet/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-accent-violet">2</div>
              <div>
                <h4 class="font-medium text-white mb-1">Loan Execution</h4>
                <p class="text-sm text-gray-400">When a borrower accepts, the smart contract simultaneously transfers the loan amount to the borrower and locks the required collateral in escrow. This happens in a single atomic transaction — either both happen or neither does.</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-8 h-8 rounded-lg bg-accent-violet/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-accent-violet">3</div>
              <div>
                <h4 class="font-medium text-white mb-1">Repayment & Settlement</h4>
                <p class="text-sm text-gray-400">When the borrower repays (principal + interest), the smart contract releases the collateral back to the borrower and sends the repayment to the lender. If the borrower defaults, the collateral is liquidated to compensate the lender.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Platform Rules -->
        <div class="glass-card p-6 mb-8">
          <h2 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <i data-lucide="scroll-text" class="w-6 h-6 text-accent-violet"></i>
            Platform Rules
          </h2>
          <ul class="space-y-3 text-sm text-gray-300">
            <li class="flex items-start gap-3">
              <i data-lucide="check" class="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5"></i>
              All loans are secured by on-chain collateral. Minimum collateral ratio is 110%.
            </li>
            <li class="flex items-start gap-3">
              <i data-lucide="check" class="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5"></i>
              Lenders set their own interest rates. The platform does not influence or guarantee rates.
            </li>
            <li class="flex items-start gap-3">
              <i data-lucide="check" class="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5"></i>
              Early repayment is allowed. Some offers may include an early repayment fee (specified in the terms).
            </li>
            <li class="flex items-start gap-3">
              <i data-lucide="check" class="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5"></i>
              Liquidation is triggered automatically when the Health Factor drops below 1.0.
            </li>
            <li class="flex items-start gap-3">
              <i data-lucide="check" class="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5"></i>
              Platform fee: 0.3% on completed loans. No fees for browsing or creating offers.
            </li>
            <li class="flex items-start gap-3">
              <i data-lucide="check" class="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5"></i>
              Users must connect a Web3 wallet to interact with the protocol. No registration required.
            </li>
          </ul>
        </div>

        <!-- FAQ -->
        <div class="glass-card overflow-hidden mb-8">
          <div class="p-6 pb-0">
            <h2 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <i data-lucide="help-circle" class="w-6 h-6 text-accent-violet"></i>
              Frequently Asked Questions
            </h2>
          </div>
          ${faqs.map((faq, i) => Components.faqItem(faq.q, faq.a, i)).join('')}
        </div>

        <!-- Non-Custodial Notice -->
        <div class="border border-accent-violet/30 bg-accent-violet/5 rounded-2xl p-6 mb-8">
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 rounded-xl bg-accent-violet/10 flex items-center justify-center flex-shrink-0">
              <i data-lucide="shield-check" class="w-5 h-5 text-accent-violet"></i>
            </div>
            <div>
              <h3 class="font-semibold text-accent-violet mb-2">Non-Custodial Protocol</h3>
              <p class="text-sm text-gray-300 leading-relaxed mb-3">
                GRAVITY is a <strong class="text-white">non-custodial aggregator</strong>. This means the protocol interface
                never holds, controls, or has access to your funds. All transactions are executed via audited,
                self-executing smart contracts deployed on the Ethereum blockchain. You maintain full ownership and
                control of your assets at all times through your own wallet.
              </p>
              <ul class="space-y-1.5 text-sm text-gray-400">
                <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-green-400"></i> No centralized custody of user funds</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-green-400"></i> Smart contract escrow for collateral only</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-green-400"></i> Direct peer-to-peer fund transfers</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-green-400"></i> No registration or KYC required</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Legal Documents -->
        <div class="glass-card p-6 mb-8">
          <h2 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <i data-lucide="scale" class="w-6 h-6 text-accent-violet"></i>
            Legal Documents
          </h2>
          <p class="text-sm text-gray-400 mb-4">Please review our legal documents to understand the terms under which the protocol operates.</p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a href="#/terms" class="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-accent-violet/30 transition-all group">
              <div class="w-10 h-10 rounded-lg bg-accent-violet/10 flex items-center justify-center flex-shrink-0">
                <i data-lucide="file-text" class="w-5 h-5 text-accent-violet"></i>
              </div>
              <div>
                <div class="font-medium text-white text-sm group-hover:text-accent-violet transition-colors">Terms of Service</div>
                <div class="text-xs text-gray-500">Usage terms & conditions</div>
              </div>
            </a>
            <a href="#/privacy" class="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-accent-cyan/30 transition-all group">
              <div class="w-10 h-10 rounded-lg bg-accent-cyan/10 flex items-center justify-center flex-shrink-0">
                <i data-lucide="eye-off" class="w-5 h-5 text-accent-cyan"></i>
              </div>
              <div>
                <div class="font-medium text-white text-sm group-hover:text-accent-cyan transition-colors">Privacy Policy</div>
                <div class="text-xs text-gray-500">Data handling practices</div>
              </div>
            </a>
            <a href="#/risk" class="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-yellow-500/30 transition-all group">
              <div class="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                <i data-lucide="alert-triangle" class="w-5 h-5 text-yellow-400"></i>
              </div>
              <div>
                <div class="font-medium text-white text-sm group-hover:text-yellow-400 transition-colors">Risk Disclosure</div>
                <div class="text-xs text-gray-500">Investment risk factors</div>
              </div>
            </a>
          </div>
        </div>

        <!-- Supported Assets -->
        <div class="glass-card p-6">
          <h2 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <i data-lucide="coins" class="w-6 h-6 text-accent-violet"></i>
            Supported Assets
          </h2>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="border-b border-white/5">
                  <th class="text-left py-3 text-gray-400 font-medium">Asset</th>
                  <th class="text-left py-3 text-gray-400 font-medium">Name</th>
                  <th class="text-right py-3 text-gray-400 font-medium">Price (USD)</th>
                  <th class="text-right py-3 text-gray-400 font-medium">Network</th>
                </tr>
              </thead>
              <tbody>
                ${Object.values(TOKENS).map(token => `
                  <tr class="border-b border-white/5 last:border-0">
                    <td class="py-3">
                      <div class="flex items-center gap-2">
                        ${Components.tokenIcon(token, 'sm')}
                        <span class="font-mono font-semibold text-white">${token.symbol}</span>
                      </div>
                    </td>
                    <td class="py-3 text-gray-300">${token.name}</td>
                    <td class="py-3 text-right font-mono text-gray-300">${Utils.formatUSD(token.priceUSD)}</td>
                    <td class="py-3 text-right text-gray-400">Ethereum</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },
};
