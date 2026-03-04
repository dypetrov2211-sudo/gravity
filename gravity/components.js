/* ============================
   GRAVITY — Reusable Components
   ============================ */

const Components = {

  // Token icon with colored background
  tokenIcon(token, size = 'md') {
    const sizes = { sm: 'w-8 h-8 text-base', md: 'w-10 h-10 text-lg', lg: 'w-14 h-14 text-2xl' };
    return `
      <div class="${sizes[size]} rounded-xl ${token.bgClass} flex items-center justify-center font-bold flex-shrink-0"
           style="color: ${token.color}">
        ${token.icon}
      </div>
    `;
  },

  // Risk badge
  riskBadge(risk) {
    return `
      <span class="risk-${risk} text-xs font-semibold px-3 py-1 rounded-full">
        ${Utils.getRiskLabel(risk)}
      </span>
    `;
  },

  // Status badge
  statusBadge(status) {
    const labels = { active: 'Active', pending: 'Pending', completed: 'Completed', overdue: 'Overdue' };
    return `
      <span class="status-${status} text-xs font-semibold px-3 py-1 rounded-full">
        ${labels[status] || status}
      </span>
    `;
  },

  // Loan card for the board
  loanCard(offer) {
    const { interest, total } = Utils.calculateRepayment(offer.amount, offer.apyPercent, offer.durationDays);

    return `
      <a href="#/loan/${offer.id}" class="glass-card-hover block p-5 stagger-item cursor-pointer group">
        <!-- Header -->
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            ${Components.tokenIcon(offer.token)}
            <div>
              <div class="font-semibold text-white group-hover:text-accent-violet transition-colors">
                ${Utils.formatCrypto(offer.amount, offer.token.symbol)}
              </div>
              <div class="text-xs text-gray-400">${Utils.formatUSD(offer.amountUSD)}</div>
            </div>
          </div>
          ${Components.riskBadge(offer.risk)}
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-3 gap-3 mb-4">
          <div>
            <div class="text-xs text-gray-500 mb-1">APY</div>
            <div class="font-mono font-bold text-sm ${offer.apyPercent > 15 ? 'text-red-400' : offer.apyPercent > 10 ? 'text-yellow-400' : 'text-green-400'}">
              ${Utils.formatPercent(offer.apyPercent)}
            </div>
          </div>
          <div>
            <div class="text-xs text-gray-500 mb-1">Duration</div>
            <div class="font-mono font-semibold text-sm text-white">
              ${Utils.formatDuration(offer.durationDays)}
            </div>
          </div>
          <div>
            <div class="text-xs text-gray-500 mb-1">Collateral</div>
            <div class="font-mono font-semibold text-sm text-white">
              ${offer.collateralPercent}%
            </div>
          </div>
        </div>

        <!-- Lender -->
        <div class="flex items-center justify-between pt-3 border-t border-white/5">
          <div class="flex items-center gap-2">
            <span class="text-lg">${offer.lender.avatar}</span>
            <span class="text-sm text-gray-400">${offer.lender.name}</span>
          </div>
          <span class="text-xs text-gray-500">${Utils.timeAgo(offer.createdAt)}</span>
        </div>
      </a>
    `;
  },

  // Stats pill
  statPill(icon, label, value, prefix = '', suffix = '') {
    return `
      <div class="glass-card p-4 flex items-center gap-3 stagger-item">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 flex items-center justify-center flex-shrink-0">
          <i data-lucide="${icon}" class="w-5 h-5 text-accent-violet"></i>
        </div>
        <div>
          <div class="text-xs text-gray-400 mb-0.5">${label}</div>
          <div class="font-mono font-bold text-lg text-white stat-number" data-target="${value}" data-prefix="${prefix}" data-suffix="${suffix}">
            ${prefix}0${suffix}
          </div>
        </div>
      </div>
    `;
  },

  // Feature card
  featureCard(icon, title, description) {
    return `
      <div class="glass-card-hover p-6 text-center stagger-item">
        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 flex items-center justify-center mx-auto mb-4">
          <i data-lucide="${icon}" class="w-7 h-7 text-accent-violet"></i>
        </div>
        <h3 class="font-semibold text-white mb-2">${title}</h3>
        <p class="text-sm text-gray-400 leading-relaxed">${description}</p>
      </div>
    `;
  },

  // Step card (how it works)
  stepCard(number, icon, title, description) {
    return `
      <div class="text-center stagger-item relative">
        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center mx-auto mb-4 relative">
          <i data-lucide="${icon}" class="w-8 h-8 text-white"></i>
          <div class="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-space-900 border-2 border-accent-violet flex items-center justify-center text-xs font-bold text-accent-violet">
            ${number}
          </div>
        </div>
        <h3 class="font-semibold text-white mb-2">${title}</h3>
        <p class="text-sm text-gray-400 leading-relaxed">${description}</p>
      </div>
    `;
  },

  // Health factor bar
  healthBar(healthFactor) {
    if (!healthFactor) return '';
    const width = Utils.getHealthWidth(healthFactor);
    const colorClass = Utils.getHealthColor(healthFactor);

    return `
      <div class="mt-3">
        <div class="flex justify-between items-center mb-1">
          <span class="text-xs text-gray-400">Health Factor</span>
          <span class="text-xs font-mono font-semibold ${healthFactor >= 1.5 ? 'text-green-400' : healthFactor >= 1.2 ? 'text-yellow-400' : 'text-red-400'}">
            ${healthFactor.toFixed(2)}
          </span>
        </div>
        <div class="health-bar-track">
          <div class="health-bar-fill ${colorClass}" style="width: ${width}%"></div>
        </div>
      </div>
    `;
  },

  // Position card (dashboard)
  positionCard(position) {
    const isLender = position.role === 'lender';
    const offer = position.loanOffer;
    const counterparty = isLender ? position.borrower : position.lender;

    return `
      <div class="glass-card p-5 stagger-item">
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-3">
            ${Components.tokenIcon(offer.token, 'sm')}
            <div>
              <div class="font-semibold text-white text-sm">
                ${Utils.formatCrypto(isLender ? position.amountLent : position.amountBorrowed, offer.token.symbol)}
              </div>
              <div class="text-xs text-gray-400">${Utils.formatPercent(offer.apyPercent)} APY</div>
            </div>
          </div>
          ${Components.statusBadge(position.status)}
        </div>

        <div class="grid grid-cols-2 gap-3 text-sm mb-3">
          <div>
            <span class="text-gray-500 text-xs">${isLender ? 'Borrower' : 'Lender'}</span>
            <div class="flex items-center gap-1 mt-0.5">
              <span class="text-sm">${counterparty.avatar}</span>
              <span class="text-gray-300 text-xs">${counterparty.name}</span>
            </div>
          </div>
          <div>
            <span class="text-gray-500 text-xs">${isLender ? 'Interest Earned' : 'Interest Owed'}</span>
            <div class="font-mono text-sm mt-0.5 ${isLender ? 'text-green-400' : 'text-yellow-400'}">
              ${isLender
                ? '+' + Utils.formatCrypto(position.interestEarned, offer.token.symbol)
                : Utils.formatCrypto(position.interestOwed, offer.token.symbol)}
            </div>
          </div>
          <div>
            <span class="text-gray-500 text-xs">Start</span>
            <div class="text-gray-300 text-xs mt-0.5">${Utils.formatDate(position.startDate)}</div>
          </div>
          <div>
            <span class="text-gray-500 text-xs">End</span>
            <div class="text-gray-300 text-xs mt-0.5">${Utils.formatDate(position.endDate)}</div>
          </div>
        </div>

        ${Components.healthBar(position.healthFactor)}
      </div>
    `;
  },

  // FAQ item (accordion)
  faqItem(question, answer, index) {
    return `
      <div class="border-b border-white/5 last:border-0">
        <div class="accordion-header" onclick="Components.toggleAccordion(${index})">
          <span class="text-sm font-medium text-white">${question}</span>
          <i data-lucide="chevron-down" class="w-4 h-4 text-gray-400 accordion-arrow" id="faq-arrow-${index}"></i>
        </div>
        <div class="accordion-content px-5 pb-4" id="faq-content-${index}">
          <p class="text-sm text-gray-400 leading-relaxed">${answer}</p>
        </div>
      </div>
    `;
  },

  // Toggle accordion
  toggleAccordion(index) {
    const content = document.getElementById(`faq-content-${index}`);
    const arrow = document.getElementById(`faq-arrow-${index}`);
    content.classList.toggle('open');
    arrow.classList.toggle('open');
  },

  // Loan calculator
  loanCalculator(offer) {
    return `
      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-4 flex items-center gap-2">
          <i data-lucide="calculator" class="w-5 h-5 text-accent-violet"></i>
          Loan Calculator
        </h3>
        <div class="space-y-4">
          <div>
            <label class="text-xs text-gray-400 mb-1 block">Borrow Amount (${offer.token.symbol})</label>
            <input type="number" id="calcAmount" class="input-glass font-mono"
                   value="${offer.amount}" min="0" max="${offer.amount}" step="any"
                   oninput="Components.updateCalculator(${offer.apyPercent}, ${offer.durationDays}, '${offer.token.symbol}', ${offer.token.priceUSD}, ${offer.collateralPercent})" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="bg-white/5 rounded-xl p-3">
              <div class="text-xs text-gray-400 mb-1">Total Interest</div>
              <div id="calcInterest" class="font-mono font-bold text-yellow-400">—</div>
              <div id="calcInterestUSD" class="font-mono text-xs text-gray-500 mt-0.5">—</div>
            </div>
            <div class="bg-white/5 rounded-xl p-3">
              <div class="text-xs text-gray-400 mb-1">Total Repayment</div>
              <div id="calcTotal" class="font-mono font-bold text-white">—</div>
              <div id="calcTotalUSD" class="font-mono text-xs text-gray-500 mt-0.5">—</div>
            </div>
          </div>
          <div class="bg-white/5 rounded-xl p-3">
            <div class="text-xs text-gray-400 mb-1">Required Collateral (${offer.collateralPercent}%)</div>
            <div id="calcCollateral" class="font-mono font-bold text-accent-violet">—</div>
            <div id="calcCollateralUSD" class="font-mono text-xs text-gray-500 mt-0.5">—</div>
          </div>
        </div>
      </div>
    `;
  },

  // Update calculator values
  updateCalculator(apy, days, symbol, priceUSD, collateralPercent = 150) {
    const amountInput = document.getElementById('calcAmount');
    const amount = parseFloat(amountInput.value) || 0;
    const { interest, total } = Utils.calculateRepayment(amount, apy, days);
    const collateral = amount * (collateralPercent / 100);

    document.getElementById('calcInterest').textContent = Utils.formatCrypto(interest, symbol);
    document.getElementById('calcInterestUSD').textContent = Utils.formatUSD(interest * priceUSD);
    document.getElementById('calcTotal').textContent = Utils.formatCrypto(total, symbol);
    document.getElementById('calcTotalUSD').textContent = Utils.formatUSD(total * priceUSD);
    document.getElementById('calcCollateral').textContent = Utils.formatCrypto(collateral, symbol);
    document.getElementById('calcCollateralUSD').textContent = Utils.formatUSD(collateral * priceUSD);
  },

  // Simple area chart using SVG
  areaChart(data, width = 600, height = 200) {
    const maxVal = Math.max(...data.map(d => Math.max(d.lending, d.borrowing)));
    const padding = { top: 20, right: 20, bottom: 40, left: 20 };
    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;

    const xStep = chartW / (data.length - 1);

    function getY(val) {
      return padding.top + chartH - (val / maxVal) * chartH;
    }

    function makePath(key) {
      return data.map((d, i) => {
        const x = padding.left + i * xStep;
        const y = getY(d[key]);
        return (i === 0 ? 'M' : 'L') + `${x},${y}`;
      }).join(' ');
    }

    function makeArea(key) {
      const line = data.map((d, i) => {
        const x = padding.left + i * xStep;
        const y = getY(d[key]);
        return `${x},${y}`;
      });
      const bottom = padding.top + chartH;
      return `M${padding.left},${bottom} L${line.join(' L')} L${padding.left + (data.length - 1) * xStep},${bottom} Z`;
    }

    const labels = data.map((d, i) => {
      const x = padding.left + i * xStep;
      return `<text x="${x}" y="${height - 8}" text-anchor="middle" fill="#55556A" font-size="11" font-family="Inter">${d.month}</text>`;
    }).join('');

    return `
      <svg viewBox="0 0 ${width} ${height}" class="w-full h-auto">
        <defs>
          <linearGradient id="lendGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="rgba(139,92,246,0.3)" />
            <stop offset="100%" stop-color="rgba(139,92,246,0)" />
          </linearGradient>
          <linearGradient id="borrowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="rgba(6,182,212,0.3)" />
            <stop offset="100%" stop-color="rgba(6,182,212,0)" />
          </linearGradient>
        </defs>

        <!-- Grid lines -->
        ${[0, 0.25, 0.5, 0.75, 1].map(frac => {
          const y = padding.top + chartH * (1 - frac);
          return `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="rgba(255,255,255,0.05)" />`;
        }).join('')}

        <!-- Areas -->
        <path d="${makeArea('lending')}" fill="url(#lendGrad)" />
        <path d="${makeArea('borrowing')}" fill="url(#borrowGrad)" />

        <!-- Lines -->
        <path d="${makePath('lending')}" fill="none" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round" />
        <path d="${makePath('borrowing')}" fill="none" stroke="#06B6D4" stroke-width="2" stroke-linecap="round" />

        <!-- Dots -->
        ${data.map((d, i) => {
          const x = padding.left + i * xStep;
          return `
            <circle cx="${x}" cy="${getY(d.lending)}" r="3" fill="#8B5CF6" />
            <circle cx="${x}" cy="${getY(d.borrowing)}" r="3" fill="#06B6D4" />
          `;
        }).join('')}

        <!-- Labels -->
        ${labels}
      </svg>
    `;
  },

  // Filter bar for loan board
  filterBar() {
    const tokens = Object.values(TOKENS);
    return `
      <div class="glass-card p-4 mb-6">
        <div class="flex flex-wrap items-center gap-4">
          <!-- Token filter -->
          <div class="flex flex-wrap gap-2">
            <button class="chip active" data-filter-token="all" onclick="App.setTokenFilter('all')">All</button>
            ${tokens.map(t => `
              <button class="chip" data-filter-token="${t.symbol}" onclick="App.setTokenFilter('${t.symbol}')">
                <span style="color:${t.color}">${t.icon}</span> ${t.symbol}
              </button>
            `).join('')}
          </div>

          <!-- Divider -->
          <div class="hidden md:block w-px h-8 bg-white/10"></div>

          <!-- Sort -->
          <div class="flex items-center gap-2">
            <span class="text-xs text-gray-400">Sort:</span>
            <select id="sortSelect" class="input-glass text-sm py-1.5 px-3 w-auto" onchange="App.setSortBy(this.value)">
              <option value="newest">Newest</option>
              <option value="apy-low">APY: Low → High</option>
              <option value="apy-high">APY: High → Low</option>
              <option value="amount-high">Amount: High → Low</option>
              <option value="amount-low">Amount: Low → High</option>
              <option value="duration-short">Duration: Short</option>
              <option value="duration-long">Duration: Long</option>
            </select>
          </div>

          <!-- Amount range -->
          <div class="flex items-center gap-2">
            <span class="text-xs text-gray-400">Min $:</span>
            <input type="number" id="minAmount" class="input-glass text-sm py-1.5 px-3 w-24 font-mono"
                   placeholder="0" oninput="App.applyFilters()" />
            <span class="text-xs text-gray-400">Max $:</span>
            <input type="number" id="maxAmount" class="input-glass text-sm py-1.5 px-3 w-24 font-mono"
                   placeholder="∞" oninput="App.applyFilters()" />
          </div>
        </div>
      </div>
    `;
  },

  // Create offer form
  createOfferForm() {
    const tokens = Object.values(TOKENS);
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Form -->
        <div class="glass-card p-6">
          <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <i data-lucide="plus-circle" class="w-6 h-6 text-accent-violet"></i>
            Create Lending Offer
          </h2>

          <div class="space-y-5">
            <!-- Token selector -->
            <div>
              <label class="text-sm text-gray-400 mb-2 block">Select Crypto</label>
              <div class="flex flex-wrap gap-2" id="tokenSelector">
                ${tokens.map((t, i) => `
                  <button class="chip ${i === 0 ? 'active' : ''}" onclick="App.selectOfferToken('${t.symbol}')" data-offer-token="${t.symbol}">
                    <span style="color:${t.color}">${t.icon}</span> ${t.symbol}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Amount -->
            <div>
              <label class="text-sm text-gray-400 mb-2 block">Loan Amount</label>
              <div class="relative">
                <input type="number" id="offerAmount" class="input-glass font-mono pr-16"
                       placeholder="0.00" min="0" step="any" oninput="App.updateOfferPreview()" />
                <span id="offerTokenLabel" class="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-mono">ETH</span>
              </div>
              <div id="offerAmountUSD" class="text-xs text-gray-500 mt-1 font-mono">≈ $0.00</div>
            </div>

            <!-- APY -->
            <div>
              <div class="flex justify-between mb-2">
                <label class="text-sm text-gray-400">Interest Rate (APY)</label>
                <span id="apyValue" class="text-sm font-mono text-accent-violet">8.0%</span>
              </div>
              <input type="range" id="offerAPY" min="1" max="30" step="0.5" value="8"
                     oninput="App.updateOfferPreview()" />
            </div>

            <!-- Duration -->
            <div>
              <label class="text-sm text-gray-400 mb-2 block">Duration</label>
              <div class="flex flex-wrap gap-2" id="durationSelector">
                <button class="chip" onclick="App.selectDuration(7)" data-duration="7">7 days</button>
                <button class="chip active" onclick="App.selectDuration(30)" data-duration="30">30 days</button>
                <button class="chip" onclick="App.selectDuration(90)" data-duration="90">90 days</button>
                <button class="chip" onclick="App.selectDuration(180)" data-duration="180">180 days</button>
                <button class="chip" onclick="App.selectDuration(365)" data-duration="365">1 year</button>
              </div>
            </div>

            <!-- Collateral -->
            <div>
              <div class="flex justify-between mb-2">
                <label class="text-sm text-gray-400">Collateral Ratio</label>
                <span id="collateralValue" class="text-sm font-mono text-accent-violet">150%</span>
              </div>
              <input type="range" id="offerCollateral" min="100" max="200" step="5" value="150"
                     oninput="App.updateOfferPreview()" />
            </div>

            <!-- Description -->
            <div>
              <label class="text-sm text-gray-400 mb-2 block">Description (optional)</label>
              <textarea id="offerDescription" class="input-glass resize-none h-20"
                        placeholder="Add a note about your offer..."
                        oninput="App.updateOfferPreview()"></textarea>
            </div>

            <!-- Submit -->
            <button class="btn-gradient w-full py-3 text-sm" onclick="App.submitOffer()">
              <span>Publish Offer</span>
            </button>
          </div>
        </div>

        <!-- Live Preview -->
        <div>
          <h3 class="text-sm text-gray-400 mb-3 uppercase tracking-wider">Live Preview</h3>
          <div id="offerPreview">
            <!-- Rendered by App.updateOfferPreview -->
          </div>
        </div>
      </div>
    `;
  },
};
