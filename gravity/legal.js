/* ============================
   GRAVITY — Legal Pages Content
   Non-Custodial P2P Lending Aggregator
   ============================ */

const Legal = {

  // ==========================================
  // TERMS OF SERVICE
  // ==========================================
  terms() {
    return `
      <div class="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-8">
          <a href="#/info" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4">
            <i data-lucide="arrow-left" class="w-4 h-4"></i>
            Back to Info
          </a>
          <h1 class="text-3xl font-bold text-white mb-2">Terms of Service</h1>
          <p class="text-sm text-gray-400">Last updated: February 11, 2026</p>
        </div>

        <div class="glass-card p-8 space-y-8 text-sm text-gray-300 leading-relaxed">

          <!-- Important Notice -->
          <div class="border border-yellow-500/30 bg-yellow-500/5 rounded-xl p-5">
            <div class="flex items-start gap-3">
              <i data-lucide="alert-triangle" class="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5"></i>
              <div>
                <p class="font-semibold text-yellow-400 mb-1">Important Notice</p>
                <p class="text-gray-300">
                  GRAVITY Protocol is a <strong class="text-white">non-custodial, decentralized aggregator interface</strong>.
                  The Protocol does not hold, manage, control, or have access to your digital assets at any point.
                  All transactions are executed directly between users through self-executing smart contracts deployed on the Ethereum blockchain.
                  By using this Protocol, you acknowledge that you are interacting with decentralized smart contracts at your own risk.
                </p>
              </div>
            </div>
          </div>

          <!-- 1. Acceptance -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the GRAVITY Protocol interface (the "Protocol", "Platform", "Interface", or "Service"),
              you ("User", "you", or "your") agree to be bound by these Terms of Service ("Terms"). If you do not agree
              to these Terms, you must not access or use the Protocol.
            </p>
            <p class="mt-2">
              These Terms constitute a legally binding agreement between you and the GRAVITY Protocol development team
              ("we", "us", or "our"). We reserve the right to modify these Terms at any time. Continued use of the
              Protocol after modifications constitutes acceptance of the updated Terms.
            </p>
          </section>

          <!-- 2. Nature of the Protocol -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">2. Nature of the Protocol</h2>
            <p class="mb-2">GRAVITY Protocol is a <strong class="text-white">non-custodial aggregator interface</strong> that:</p>
            <ul class="list-disc list-inside space-y-1 ml-4">
              <li>Provides a user interface for interacting with decentralized smart contracts on the Ethereum blockchain;</li>
              <li>Aggregates and displays peer-to-peer lending offers created by other users;</li>
              <li><strong class="text-white">Does NOT custody, hold, manage, or control</strong> any user funds, digital assets, or private keys;</li>
              <li><strong class="text-white">Does NOT act</strong> as a financial intermediary, broker, dealer, exchange, bank, custodian, or fiduciary;</li>
              <li><strong class="text-white">Does NOT execute</strong> trades or transactions on behalf of users — all transactions are initiated and signed by users directly;</li>
              <li>Does NOT provide financial, investment, tax, or legal advice of any kind.</li>
            </ul>
            <p class="mt-3">
              The Protocol is purely a software interface. You retain full control and custody of your digital assets at all times.
              When you use the Protocol, you interact directly with the underlying blockchain and smart contracts — not with us.
            </p>
          </section>

          <!-- 3. Eligibility -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">3. Eligibility</h2>
            <p>By using the Protocol, you represent and warrant that:</p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li>You are at least 18 years of age or the age of majority in your jurisdiction;</li>
              <li>You have the legal capacity to enter into these Terms;</li>
              <li>You are not located in, or a citizen or resident of, any jurisdiction where use of the Protocol would be prohibited or restricted by applicable law;</li>
              <li>You are not subject to any sanctions administered or enforced by OFAC, the United Nations, the European Union, or any other governmental authority;</li>
              <li>You will not use the Protocol for any illegal activity, including but not limited to money laundering, terrorist financing, or sanctions evasion;</li>
              <li>You understand the risks associated with cryptocurrency lending and borrowing, including the risk of total loss of funds.</li>
            </ul>
          </section>

          <!-- 4. Non-Custodial Nature -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">4. Non-Custodial Architecture</h2>
            <p>
              The Protocol operates on a fully non-custodial architecture. This means:
            </p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li><strong class="text-white">Your keys, your crypto:</strong> We never have access to your private keys or seed phrases. You connect your own Web3 wallet (e.g., MetaMask) and sign all transactions yourself.</li>
              <li><strong class="text-white">Direct peer-to-peer:</strong> Loan funds flow directly from lender to borrower through the smart contract. At no point does the Protocol hold funds in transit.</li>
              <li><strong class="text-white">Smart contract escrow:</strong> Collateral is locked in an audited, immutable smart contract — not in our custody. The release of collateral is governed entirely by the smart contract code.</li>
              <li><strong class="text-white">No account required:</strong> The Protocol does not require registration, email addresses, passwords, or personal information. Your blockchain address is your identity.</li>
            </ul>
          </section>

          <!-- 5. Smart Contracts -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">5. Smart Contract Interactions</h2>
            <p>
              By using the Protocol, you acknowledge and agree that:
            </p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li>You are interacting directly with smart contracts deployed on a public blockchain;</li>
              <li>Smart contract transactions are <strong class="text-white">irreversible</strong> once confirmed on the blockchain;</li>
              <li>We do not have the ability to reverse, cancel, or modify any blockchain transaction;</li>
              <li>Smart contracts, despite auditing, may contain undiscovered bugs or vulnerabilities;</li>
              <li>You are solely responsible for verifying the correctness and terms of any transaction before signing;</li>
              <li>Gas fees (network transaction fees) are paid to blockchain validators, not to us, and are non-refundable.</li>
            </ul>
          </section>

          <!-- 6. Lending and Borrowing -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">6. Lending and Borrowing</h2>
            <p>The Protocol facilitates peer-to-peer lending under the following conditions:</p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li><strong class="text-white">Lender responsibilities:</strong> Lenders set their own terms (amount, interest rate, duration, collateral requirements). Lenders must ensure they have sufficient token balance and have approved the smart contract.</li>
              <li><strong class="text-white">Borrower responsibilities:</strong> Borrowers must provide sufficient collateral as specified in the offer terms. Borrowers are responsible for timely repayment.</li>
              <li><strong class="text-white">Collateral and liquidation:</strong> If a borrower fails to repay by the loan deadline, the smart contract allows the lender to claim the locked collateral. This process is entirely automated and cannot be reversed.</li>
              <li><strong class="text-white">Interest rates:</strong> Interest rates are set exclusively by lenders. The Protocol does not set, recommend, or regulate interest rates.</li>
              <li><strong class="text-white">Protocol fee:</strong> A protocol fee of 0.3% is charged on the interest portion of successfully completed loans. This fee is deducted automatically by the smart contract.</li>
            </ul>
          </section>

          <!-- 7. Risks -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">7. Risk Acknowledgment</h2>
            <p>You expressly acknowledge and assume the following risks:</p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li><strong class="text-white">Market risk:</strong> The value of digital assets is highly volatile and can decrease rapidly, potentially resulting in total loss;</li>
              <li><strong class="text-white">Smart contract risk:</strong> Bugs, exploits, or vulnerabilities in smart contracts could lead to loss of funds;</li>
              <li><strong class="text-white">Liquidation risk:</strong> Collateral may be liquidated if market conditions change unfavorably;</li>
              <li><strong class="text-white">Counterparty risk:</strong> While loans are collateralized, there is inherent risk in any peer-to-peer transaction;</li>
              <li><strong class="text-white">Regulatory risk:</strong> Changes in law or regulation may affect the legality or functionality of the Protocol in your jurisdiction;</li>
              <li><strong class="text-white">Network risk:</strong> Blockchain network congestion, forks, or failures could affect transaction processing;</li>
              <li><strong class="text-white">Oracle risk:</strong> Price feeds used for collateral valuation may be inaccurate or delayed;</li>
              <li><strong class="text-white">Technology risk:</strong> Browser extensions, wallets, or third-party integrations may malfunction.</li>
            </ul>
          </section>

          <!-- 8. No Financial Advice -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">8. No Financial Advice</h2>
            <p>
              Nothing on the Protocol constitutes financial, investment, legal, or tax advice. The Protocol displays
              information provided by third-party smart contracts and blockchain data. Any "risk levels", "health factors",
              or similar indicators displayed on the Interface are for informational purposes only and should not be relied
              upon as financial advice. You should consult a qualified financial advisor before making any investment decisions.
            </p>
          </section>

          <!-- 9. Intellectual Property -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">9. Intellectual Property</h2>
            <p>
              The GRAVITY name, logo, user interface design, and associated branding materials are proprietary and protected
              by intellectual property laws. The underlying smart contract code is open-source and available on public blockchains.
              The Protocol interface is provided as-is for interaction with public blockchain infrastructure.
            </p>
          </section>

          <!-- 10. Limitation of Liability -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">10. Limitation of Liability</h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE PROTOCOL AND ITS DEVELOPERS, CONTRIBUTORS, AND
              AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES,
              INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM:
            </p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li>Your use of or inability to use the Protocol;</li>
              <li>Any transaction executed through the smart contracts;</li>
              <li>Unauthorized access to or alteration of your transmissions or data;</li>
              <li>Loss of digital assets due to smart contract interactions;</li>
              <li>Market fluctuations affecting the value of your digital assets;</li>
              <li>Actions or inactions of other users or third parties.</li>
            </ul>
            <p class="mt-2">
              THE PROTOCOL IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
            </p>
          </section>

          <!-- 11. Indemnification -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">11. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless the Protocol's development team, contributors, and affiliates from
              any claims, damages, losses, liabilities, and expenses (including legal fees) arising from your use of the
              Protocol, your violation of these Terms, or your violation of any rights of a third party.
            </p>
          </section>

          <!-- 12. Governing Law -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">12. Governing Law & Dispute Resolution</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction of incorporation
              of the Protocol's legal entity, without regard to its conflict of law principles. Any disputes arising from
              these Terms or your use of the Protocol shall be resolved through binding arbitration in accordance with
              the rules of a recognized international arbitration institution.
            </p>
          </section>

          <!-- 13. Severability -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">13. Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or
              eliminated to the minimum extent necessary so that the remaining provisions of these Terms shall remain in
              full force and effect.
            </p>
          </section>

          <!-- 14. Contact -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">14. Contact Information</h2>
            <p>
              For questions regarding these Terms of Service, please reach out through our official community channels
              on Twitter, GitHub, or Discord. As a decentralized protocol, there is no centralized customer support
              department — community governance and open-source collaboration are the primary avenues for communication.
            </p>
          </section>

        </div>
      </div>
    `;
  },

  // ==========================================
  // PRIVACY POLICY
  // ==========================================
  privacy() {
    return `
      <div class="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-8">
          <a href="#/info" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4">
            <i data-lucide="arrow-left" class="w-4 h-4"></i>
            Back to Info
          </a>
          <h1 class="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
          <p class="text-sm text-gray-400">Last updated: February 11, 2026</p>
        </div>

        <div class="glass-card p-8 space-y-8 text-sm text-gray-300 leading-relaxed">

          <!-- Key Principle -->
          <div class="border border-accent-violet/30 bg-accent-violet/5 rounded-xl p-5">
            <div class="flex items-start gap-3">
              <i data-lucide="shield" class="w-5 h-5 text-accent-violet flex-shrink-0 mt-0.5"></i>
              <div>
                <p class="font-semibold text-accent-violet mb-1">Privacy by Design</p>
                <p class="text-gray-300">
                  As a <strong class="text-white">non-custodial protocol</strong>, GRAVITY is designed to minimize data collection.
                  We do not require registration, do not collect personal information, and do not have access to your wallet or private keys.
                  Your blockchain address is your identity — we do not link it to any off-chain personal data.
                </p>
              </div>
            </div>
          </div>

          <!-- 1. Introduction -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">1. Introduction</h2>
            <p>
              This Privacy Policy explains how the GRAVITY Protocol interface ("we", "us", "our") handles information
              when you use our decentralized application interface. Because GRAVITY is a non-custodial protocol,
              our data practices are fundamentally different from traditional financial services.
            </p>
          </section>

          <!-- 2. What We Do NOT Collect -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">2. Information We Do NOT Collect</h2>
            <p>As a non-custodial aggregator, we explicitly <strong class="text-white">do not</strong> collect:</p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li>Names, email addresses, phone numbers, or any personal identification information;</li>
              <li>Private keys, seed phrases, wallet passwords, or authentication credentials;</li>
              <li>Bank account information, credit card numbers, or traditional payment data;</li>
              <li>Government-issued identification documents (no KYC/KYB required);</li>
              <li>Physical addresses or geolocation data;</li>
              <li>Social Security numbers, tax identification numbers, or similar government identifiers.</li>
            </ul>
          </section>

          <!-- 3. What Information Is Publicly Available -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">3. Publicly Available Blockchain Data</h2>
            <p>
              When you interact with the Protocol, certain information is recorded on the public blockchain.
              This data is inherently public and accessible to anyone:
            </p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li>Your blockchain wallet address;</li>
              <li>Transaction hashes and details (amounts, timestamps, contract interactions);</li>
              <li>Smart contract state changes (loan offers, acceptances, repayments);</li>
              <li>Gas fees paid for transactions.</li>
            </ul>
            <p class="mt-2">
              This data exists on the blockchain independently of our Protocol. We do not control, manage, or have the
              ability to delete blockchain data. The blockchain is immutable by design.
            </p>
          </section>

          <!-- 4. Technical Data -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">4. Technical Data</h2>
            <p>
              The Protocol interface may passively collect minimal technical data for performance and security purposes:
            </p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li><strong class="text-white">Server logs:</strong> IP address, browser type, operating system, referring URL, and access timestamps (standard web server logs);</li>
              <li><strong class="text-white">Error tracking:</strong> Anonymous error reports to maintain interface stability;</li>
              <li><strong class="text-white">Analytics:</strong> Aggregated, anonymized usage statistics (page views, feature usage) to improve the interface.</li>
            </ul>
            <p class="mt-2">
              This technical data is not linked to blockchain addresses or used to identify individual users.
              It is retained for a maximum of 30 days and is used solely for operational purposes.
            </p>
          </section>

          <!-- 5. Cookies -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">5. Cookies & Local Storage</h2>
            <p>
              The Protocol interface may use browser local storage to save your preferences (such as theme settings
              or previously connected wallet type). These are stored locally on your device and are not transmitted
              to any server. You can clear this data at any time through your browser settings.
            </p>
            <p class="mt-2">
              We do not use tracking cookies, advertising cookies, or third-party analytics cookies.
            </p>
          </section>

          <!-- 6. Third Parties -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">6. Third-Party Services</h2>
            <p>The Protocol interface integrates with the following third-party services:</p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li><strong class="text-white">Web3 wallets</strong> (MetaMask, WalletConnect, etc.) — we do not control these services and their own privacy policies apply;</li>
              <li><strong class="text-white">Blockchain RPC providers</strong> — to read blockchain data; their privacy policies govern their data practices;</li>
              <li><strong class="text-white">CDN providers</strong> — for serving static assets (fonts, icons); standard CDN privacy practices apply;</li>
              <li><strong class="text-white">Price feed oracles</strong> — for real-time asset pricing data.</li>
            </ul>
            <p class="mt-2">
              We recommend reviewing the privacy policies of any third-party service you interact with through the Protocol.
            </p>
          </section>

          <!-- 7. Data Security -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">7. Data Security</h2>
            <p>
              Since we do not collect or store personal data, the primary security consideration is the security
              of the smart contracts and the interface itself. We employ the following measures:
            </p>
            <ul class="list-disc list-inside space-y-1 ml-4 mt-2">
              <li>Smart contracts are audited by independent security firms;</li>
              <li>The interface is served over HTTPS with strict transport security;</li>
              <li>Open-source code allows community review and vulnerability disclosure;</li>
              <li>No centralized database or user data repository exists to be compromised.</li>
            </ul>
          </section>

          <!-- 8. Your Rights -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">8. Your Rights</h2>
            <p>
              Because we do not collect personal data, traditional data subject rights (access, rectification, deletion)
              are generally not applicable. However, if you believe we have inadvertently collected personal data, you may
              contact us through our community channels to request its deletion.
            </p>
            <p class="mt-2">
              For blockchain data: as the blockchain is immutable and decentralized, no party (including us) has the
              ability to modify or delete on-chain data. This is a fundamental property of blockchain technology.
            </p>
          </section>

          <!-- 9. International Users -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">9. International Users</h2>
            <p>
              The Protocol interface is accessible globally. If you are located in the European Economic Area (EEA),
              United Kingdom, or other jurisdictions with specific data protection laws, please note that the minimal
              technical data we collect may be processed in various jurisdictions. By using the Protocol, you consent
              to this processing.
            </p>
          </section>

          <!-- 10. Children -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">10. Children's Privacy</h2>
            <p>
              The Protocol is not intended for use by individuals under 18 years of age. We do not knowingly collect
              data from minors. If you are under 18, you must not use the Protocol.
            </p>
          </section>

          <!-- 11. Changes -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">11. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an
              updated "Last updated" date. Continued use of the Protocol after changes constitutes acceptance of the
              updated Privacy Policy.
            </p>
          </section>

          <!-- 12. Contact -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">12. Contact</h2>
            <p>
              For privacy-related inquiries, please reach out through our official community channels on Twitter,
              GitHub, or Discord.
            </p>
          </section>

        </div>
      </div>
    `;
  },

  // ==========================================
  // RISK DISCLOSURE
  // ==========================================
  risk() {
    return `
      <div class="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-8">
          <a href="#/info" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4">
            <i data-lucide="arrow-left" class="w-4 h-4"></i>
            Back to Info
          </a>
          <h1 class="text-3xl font-bold text-white mb-2">Risk Disclosure Statement</h1>
          <p class="text-sm text-gray-400">Last updated: February 11, 2026</p>
        </div>

        <div class="glass-card p-8 space-y-8 text-sm text-gray-300 leading-relaxed">

          <!-- Critical Warning -->
          <div class="border border-red-500/30 bg-red-500/5 rounded-xl p-5">
            <div class="flex items-start gap-3">
              <i data-lucide="alert-octagon" class="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5"></i>
              <div>
                <p class="font-bold text-red-400 mb-2 text-base">CRITICAL RISK WARNING</p>
                <p class="text-gray-300">
                  Cryptocurrency lending and borrowing involves <strong class="text-white">substantial risk of loss</strong>,
                  including the <strong class="text-white">possible loss of all invested capital</strong>. Digital assets are
                  highly volatile and speculative. Only participate with funds you can afford to lose entirely.
                  <strong class="text-white">This is not financial advice.</strong> Past performance does not guarantee future results.
                </p>
              </div>
            </div>
          </div>

          <!-- 1. General -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">1. General Risk Statement</h2>
            <p>
              This Risk Disclosure Statement is provided by the GRAVITY Protocol, a non-custodial, decentralized peer-to-peer
              crypto lending aggregator. By using the Protocol, you acknowledge that you have read, understood, and accepted
              all risks described herein. The Protocol does not provide any guarantees regarding the performance, security,
              or value of any digital asset or transaction.
            </p>
          </section>

          <!-- 2. Market Risks -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">2. Market & Volatility Risks</h2>
            <div class="space-y-3">
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Price Volatility</h4>
                <p>Cryptocurrency prices can fluctuate dramatically within minutes. A 50%+ price drop in a single day is not uncommon. This volatility directly impacts collateral values and loan-to-value ratios.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Collateral Devaluation</h4>
                <p>If you are a borrower, the value of your locked collateral may decrease below the required threshold, triggering liquidation. You may lose your entire collateral position.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Lender Risk</h4>
                <p>If you are a lender, in the event of borrower default, the collateral you receive may be worth less than the loan principal if market conditions have changed significantly since the loan was funded.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Stablecoin De-Peg Risk</h4>
                <p>Stablecoins (USDT, USDC, DAI) may lose their peg to the US dollar. Historical events have demonstrated that no stablecoin is guaranteed to maintain its peg.</p>
              </div>
            </div>
          </section>

          <!-- 3. Smart Contract Risks -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">3. Smart Contract & Technical Risks</h2>
            <div class="space-y-3">
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Smart Contract Vulnerabilities</h4>
                <p>Despite security audits, smart contracts may contain undiscovered bugs, exploits, or logical errors. These could lead to permanent loss of funds with no recourse or remedy.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Immutability</h4>
                <p>Once deployed, smart contracts cannot be modified. If a bug is discovered, it cannot be patched in the existing contract. Migration to a new contract may not preserve all state.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Blockchain Network Risks</h4>
                <p>Network congestion may cause transaction delays or failures. Network forks, rollbacks, or consensus failures could affect transaction finality. Gas price spikes may make transactions prohibitively expensive.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Oracle Failure</h4>
                <p>Price data from external oracles may be delayed, manipulated, or inaccurate. This could lead to incorrect collateral valuations and unjust liquidations.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Front-Running & MEV</h4>
                <p>Blockchain transactions are publicly visible before confirmation. Malicious actors may exploit this transparency through front-running, sandwich attacks, or other MEV (Maximal Extractable Value) strategies.</p>
              </div>
            </div>
          </section>

          <!-- 4. Protocol-Specific Risks -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">4. Protocol-Specific Risks</h2>
            <div class="space-y-3">
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Counterparty Risk</h4>
                <p>While loans are collateralized, the counterparty to your transaction is an anonymous blockchain address. You have no recourse against the other party outside of the smart contract's automated mechanisms.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Liquidation Risk</h4>
                <p>Borrowers: if you fail to repay by the deadline, your collateral will be automatically transferred to the lender. This process is irreversible. There is no grace period or appeal mechanism.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">No Insurance</h4>
                <p>Digital assets on the Protocol are NOT insured by any government agency (FDIC, SIPC, etc.) or private insurance fund. There is no deposit guarantee scheme.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Non-Custodial Responsibility</h4>
                <p>Because the Protocol is non-custodial, you are solely responsible for the security of your wallet, private keys, and seed phrases. If you lose access to your wallet, we cannot recover your funds.</p>
              </div>
            </div>
          </section>

          <!-- 5. Regulatory Risks -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">5. Regulatory & Legal Risks</h2>
            <div class="space-y-3">
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Regulatory Uncertainty</h4>
                <p>The regulatory status of cryptocurrencies, DeFi protocols, and peer-to-peer lending varies by jurisdiction and is rapidly evolving. Activities that are legal today may become restricted or prohibited.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Tax Obligations</h4>
                <p>Cryptocurrency lending and borrowing may create taxable events in your jurisdiction. You are solely responsible for determining your tax obligations and reporting requirements. The Protocol does not provide tax reporting.</p>
              </div>
              <div class="bg-white/5 rounded-xl p-4">
                <h4 class="font-semibold text-white mb-1">Geographic Restrictions</h4>
                <p>Use of the Protocol may be prohibited in certain jurisdictions. It is your responsibility to ensure that your use of the Protocol complies with all applicable laws in your jurisdiction.</p>
              </div>
            </div>
          </section>

          <!-- 6. Wallet & Security Risks -->
          <section>
            <h2 class="text-lg font-bold text-white mb-3">6. Wallet & Security Risks</h2>
            <ul class="list-disc list-inside space-y-2 ml-4">
              <li><strong class="text-white">Private key loss:</strong> If you lose your private keys or seed phrase, your funds are permanently inaccessible. No party, including the Protocol, can recover them.</li>
              <li><strong class="text-white">Wallet compromise:</strong> If your wallet is compromised through phishing, malware, or social engineering, attackers can drain all your assets.</li>
              <li><strong class="text-white">Malicious approvals:</strong> Granting token approvals to smart contracts carries inherent risk. Only approve trusted contracts and consider revoking unused approvals.</li>
              <li><strong class="text-white">Phishing:</strong> Verify you are on the official GRAVITY Protocol domain. Do not enter your seed phrase on any website.</li>
            </ul>
          </section>

          <!-- 7. Acknowledgment -->
          <section>
            <div class="border border-white/10 bg-white/5 rounded-xl p-6">
              <h2 class="text-lg font-bold text-white mb-3">7. Risk Acknowledgment</h2>
              <p class="mb-3">
                By using the GRAVITY Protocol, you explicitly acknowledge and accept that:
              </p>
              <ul class="list-disc list-inside space-y-2 ml-4">
                <li>You have read and understood this entire Risk Disclosure Statement;</li>
                <li>You understand that cryptocurrency lending and borrowing is <strong class="text-white">inherently risky</strong> and may result in total loss of funds;</li>
                <li>You are using the Protocol <strong class="text-white">at your own risk</strong> and of your own free will;</li>
                <li>The Protocol is non-custodial and does not hold, manage, or control your funds;</li>
                <li>You are solely responsible for your own financial decisions;</li>
                <li>You will not hold the Protocol, its developers, or contributors liable for any losses;</li>
                <li>You have conducted your own research and due diligence (DYOR);</li>
                <li>You only participate with funds you can afford to lose entirely.</li>
              </ul>
            </div>
          </section>

        </div>
      </div>
    `;
  },
};
