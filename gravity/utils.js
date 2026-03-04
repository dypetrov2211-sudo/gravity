/* ============================
   GRAVITY — Utility Functions
   ============================ */

const Utils = {
  // Format currency (USD)
  formatUSD(amount) {
    if (amount >= 1_000_000) {
      return '$' + (amount / 1_000_000).toFixed(2) + 'M';
    }
    if (amount >= 1_000) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(amount);
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(amount);
  },

  // Format crypto amount
  formatCrypto(amount, symbol) {
    if (amount >= 1000) {
      return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(amount) + ' ' + symbol;
    }
    const decimals = amount < 1 ? 4 : amount < 10 ? 3 : 2;
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: decimals }).format(amount) + ' ' + symbol;
  },

  // Format percent
  formatPercent(value) {
    return value.toFixed(1) + '%';
  },

  // Format days
  formatDuration(days) {
    if (days === 1) return '1 day';
    if (days < 30) return days + ' days';
    if (days < 365) {
      const months = Math.round(days / 30);
      return months === 1 ? '1 month' : months + ' months';
    }
    return '1 year';
  },

  // Relative time
  timeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return diffMins + 'm ago';
    if (diffHours < 24) return diffHours + 'h ago';
    if (diffDays < 30) return diffDays + 'd ago';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  },

  // Format date
  formatDate(date) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  },

  // Animated count-up
  animateCountUp(element, target, duration = 1500, prefix = '', suffix = '') {
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = start + (target - start) * eased;

      if (target >= 1000000) {
        element.textContent = prefix + (current / 1000000).toFixed(2) + 'M' + suffix;
      } else if (target >= 1000) {
        element.textContent = prefix + Math.round(current).toLocaleString('en-US') + suffix;
      } else if (target < 10) {
        element.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        element.textContent = prefix + Math.round(current).toLocaleString('en-US') + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  },

  // Get risk level from APY + collateral
  getRiskLevel(apy, collateral) {
    if (apy > 15 || collateral >= 180) return 'high';
    if (apy > 10 || collateral >= 160) return 'medium';
    return 'low';
  },

  // Get risk label
  getRiskLabel(risk) {
    return { low: 'Low Risk', medium: 'Medium Risk', high: 'High Risk' }[risk] || 'Unknown';
  },

  // Get health factor color class
  getHealthColor(hf) {
    if (hf >= 1.5) return 'bg-green-500';
    if (hf >= 1.2) return 'bg-yellow-500';
    return 'bg-red-500';
  },

  // Get health factor width percent
  getHealthWidth(hf) {
    return Math.min(Math.max((hf / 2) * 100, 5), 100);
  },

  // Calculate loan repayment
  calculateRepayment(amount, apyPercent, durationDays) {
    const interest = amount * (apyPercent / 100) * (durationDays / 365);
    return {
      interest: interest,
      total: amount + interest,
    };
  },

  // Show toast notification
  showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const iconMap = {
      success: 'check-circle',
      error: 'x-circle',
      info: 'info',
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i data-lucide="${iconMap[type]}" class="w-5 h-5 flex-shrink-0"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    lucide.createIcons({ nodes: [toast] });

    setTimeout(() => {
      toast.style.animation = 'toast-out 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  // Show modal
  showModal(title, content, actions) {
    const container = document.getElementById('modalContainer');
    container.classList.remove('hidden');
    container.innerHTML = `
      <div class="modal-overlay fixed inset-0 flex items-center justify-center p-4" onclick="if(event.target===this)Utils.closeModal()">
        <div class="modal-content glass-card p-6 max-w-md w-full mx-auto">
          <h3 class="text-lg font-bold mb-4">${title}</h3>
          <div class="text-gray-300 text-sm mb-6">${content}</div>
          <div class="flex gap-3 justify-end">${actions}</div>
        </div>
      </div>
    `;
    lucide.createIcons({ nodes: [container] });
  },

  // Close modal
  closeModal() {
    const container = document.getElementById('modalContainer');
    container.classList.add('hidden');
    container.innerHTML = '';
  },

  // Apply stagger animation to children
  staggerChildren(parentSelector, delay = 80) {
    const parent = document.querySelector(parentSelector);
    if (!parent) return;
    const children = parent.querySelectorAll('.stagger-item');
    children.forEach((child, i) => {
      child.style.animationDelay = `${i * delay}ms`;
    });
  },

  // Intersection Observer for scroll animations
  observeElements(selector) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('page-enter');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
  },
};
