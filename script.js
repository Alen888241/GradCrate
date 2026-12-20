// GradCrate - interactive behavior
(function () {
  'use strict';

  // ---------- Utilities ----------
  function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(value);
  }

  function formatNumber(value, decimals) {
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    }).format(value);
  }

  function getNumber(id) {
    var el = document.getElementById(id);
    var raw = el.value.trim();
    if (raw === '') return null;
    var num = Number(raw);
    return Number.isFinite(num) ? num : null;
  }

  function showResult(resultEl, valueEl, noteEl, value, note, isError) {
    resultEl.classList.toggle('error', !!isError);
    valueEl.textContent = value;
    noteEl.textContent = note;
  }

  // ---------- Mobile nav ----------
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close menu when a nav link is clicked (mobile)
    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!navMenu.classList.contains('open')) return;
      if (navToggle.contains(e.target) || navMenu.contains(e.target)) return;
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    });
  }

  // ---------- ROI Calculator ----------
  var roiBtn = document.getElementById('calcRoiBtn');
  if (roiBtn) {
    roiBtn.addEventListener('click', function () {
      var gain = getNumber('roiGain');
      var cost = getNumber('roiCost');
      var resultEl = document.getElementById('roiResult');
      var valueEl = document.getElementById('roiValue');
      var noteEl = document.getElementById('roiNote');

      if (gain === null || cost === null) {
        showResult(resultEl, valueEl, noteEl, 'Missing input', 'Please enter both gain and cost.', true);
        return;
      }
      if (cost <= 0) {
        showResult(resultEl, valueEl, noteEl, 'Invalid cost', 'Cost must be greater than 0.', true);
        return;
      }

      var roi = ((gain - cost) / cost) * 100;
      var net = gain - cost;
      var note = 'Net profit: ' + formatCurrency(net) + '. ';
      note += roi >= 0 ? 'Positive return on investment.' : 'Negative return (a loss).';
      showResult(resultEl, valueEl, noteEl, formatNumber(roi, 2) + '%', note, false);
    });
  }

  // ---------- Break-even Calculator ----------
  var beBtn = document.getElementById('calcBeBtn');
  if (beBtn) {
    beBtn.addEventListener('click', function () {
      var fixed = getNumber('beFixed');
      var price = getNumber('bePrice');
      var variable = getNumber('beVariable');
      var resultEl = document.getElementById('beResult');
      var valueEl = document.getElementById('beValue');
      var noteEl = document.getElementById('beNote');

      if (fixed === null || price === null || variable === null) {
        showResult(resultEl, valueEl, noteEl, 'Missing input', 'Please fill in all three fields.', true);
        return;
      }
      if (fixed < 0 || price < 0 || variable < 0) {
        showResult(resultEl, valueEl, noteEl, 'Invalid input', 'Values cannot be negative.', true);
        return;
      }
      if (price <= variable) {
        showResult(resultEl, valueEl, noteEl, 'No break-even', 'Price per unit must be greater than variable cost to break even.', true);
        return;
      }

      var contribution = price - variable;
      var units = fixed / contribution;
      var unitsRounded = Math.ceil(units);
      var revenue = unitsRounded * price;
      var note = 'Contribution margin: ' + formatCurrency(contribution) + ' per unit. ';
      note += 'Revenue at break-even: ' + formatCurrency(revenue) + '.';
      showResult(resultEl, valueEl, noteEl, formatNumber(unitsRounded, 0) + ' units', note, false);
    });
  }

  // ---------- Compound Interest Calculator ----------
  var ciBtn = document.getElementById('calcCiBtn');
  if (ciBtn) {
    ciBtn.addEventListener('click', function () {
      var principal = getNumber('ciPrincipal');
      var rate = getNumber('ciRate');
      var years = getNumber('ciYears');
      var freq = Number(document.getElementById('ciFreq').value);
      var resultEl = document.getElementById('ciResult');
      var valueEl = document.getElementById('ciValue');
      var noteEl = document.getElementById('ciNote');

      if (principal === null || rate === null || years === null) {
        showResult(resultEl, valueEl, noteEl, 'Missing input', 'Please fill in principal, rate, and years.', true);
        return;
      }
      if (principal < 0 || rate < 0 || years < 0) {
        showResult(resultEl, valueEl, noteEl, 'Invalid input', 'Values cannot be negative.', true);
        return;
      }

      var r = rate / 100;
      var amount = principal * Math.pow(1 + (r / freq), freq * years);
      var interest = amount - principal;
      var note = 'Interest earned: ' + formatCurrency(interest) + ' over ' + formatNumber(years, 2) + ' year(s).';
      showResult(resultEl, valueEl, noteEl, formatCurrency(amount), note, false);
    });
  }

  // ---------- Markup & Margin Calculator ----------
  var mmBtn = document.getElementById('calcMmBtn');
  if (mmBtn) {
    mmBtn.addEventListener('click', function () {
      var cost = getNumber('mmCost');
      var price = getNumber('mmPrice');
      var resultEl = document.getElementById('mmResult');
      var valueEl = document.getElementById('mmValue');
      var noteEl = document.getElementById('mmNote');

      if (cost === null || price === null) {
        showResult(resultEl, valueEl, noteEl, 'Missing input', 'Please enter both cost and selling price.', true);
        return;
      }
      if (cost < 0 || price < 0) {
        showResult(resultEl, valueEl, noteEl, 'Invalid input', 'Values cannot be negative.', true);
        return;
      }
      if (cost === 0) {
        showResult(resultEl, valueEl, noteEl, 'Invalid cost', 'Cost must be greater than 0 to calculate markup.', true);
        return;
      }
      if (price === 0) {
        showResult(resultEl, valueEl, noteEl, 'Invalid price', 'Selling price must be greater than 0.', true);
        return;
      }

      var profit = price - cost;
      var margin = (profit / price) * 100;
      var markup = (profit / cost) * 100;
      var note = 'Markup: ' + formatNumber(markup, 2) + '% | Profit per unit: ' + formatCurrency(profit) + '.';
      showResult(resultEl, valueEl, noteEl, 'Margin: ' + formatNumber(margin, 2) + '%', note, false);
    });
  }

  // ---------- EMI Calculator ----------
  var emiBtn = document.getElementById('calcEmiBtn');
  if (emiBtn) {
    emiBtn.addEventListener('click', function () {
      var principal = getNumber('emiPrincipal');
      var annualRate = getNumber('emiRate');
      var years = getNumber('emiYears');
      var resultEl = document.getElementById('emiResult');
      var valueEl = document.getElementById('emiValue');
      var noteEl = document.getElementById('emiNote');

      if (principal === null || annualRate === null || years === null) {
        showResult(resultEl, valueEl, noteEl, 'Missing input', 'Please fill in loan amount, interest rate, and tenure.', true);
        return;
      }
      if (principal <= 0 || annualRate < 0 || years <= 0) {
        showResult(resultEl, valueEl, noteEl, 'Invalid input', 'Loan amount and tenure must be greater than 0.', true);
        return;
      }

      var monthlyRate = (annualRate / 100) / 12;
      var months = Math.round(years * 12);
      var emi;

      if (monthlyRate === 0) {
        emi = principal / months;
      } else {
        var factor = Math.pow(1 + monthlyRate, months);
        emi = (principal * monthlyRate * factor) / (factor - 1);
      }

      var totalPayment = emi * months;
      var totalInterest = totalPayment - principal;
      var note = 'Total payment: ' + formatCurrency(totalPayment) + ' | Total interest: ' + formatCurrency(totalInterest) + ' | Tenure: ' + months + ' months.';
      showResult(resultEl, valueEl, noteEl, formatCurrency(emi) + ' / month', note, false);
    });
  }

  // ---------- Tabs (Cheat sheets) ----------
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('.tab-btn[data-tab]'));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll('.tab-panel'));

  function activateTab(tabId, focusButton) {
    tabButtons.forEach(function (btn) {
      var isActive = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive && focusButton) btn.focus();
    });

    tabPanels.forEach(function (panel) {
      var isActive = panel.id === tabId;
      panel.classList.toggle('active', isActive);
      panel.hidden = !isActive;
    });
  }

  tabButtons.forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      activateTab(btn.getAttribute('data-tab'), false);
    });

    btn.addEventListener('keydown', function (e) {
      var newIndex = index;
      if (e.key === 'ArrowRight') newIndex = (index + 1) % tabButtons.length;
      else if (e.key === 'ArrowLeft') newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      else if (e.key === 'Home') newIndex = 0;
      else if (e.key === 'End') newIndex = tabButtons.length - 1;
      else return;

      e.preventDefault();
      var target = tabButtons[newIndex];
      activateTab(target.getAttribute('data-tab'), true);
    });
  });

  // ---------- Career checklist (localStorage) ----------
  var checklist = document.getElementById('careerChecklist');
  var progressFill = document.getElementById('progressFill');
  var progressText = document.getElementById('progressText');
  var progressBar = document.getElementById('progressBar');
  var resetChecklistBtn = document.getElementById('resetChecklistBtn');
  var STORAGE_KEY = 'gradcrate-career-checklist';

  function loadChecklistState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveChecklistState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage errors (private mode/quota)
    }
  }

  function updateProgress() {
    if (!checklist) return;
    var boxes = checklist.querySelectorAll('input[type="checkbox"]');
    var total = boxes.length;
    var checked = 0;
    boxes.forEach(function (box) { if (box.checked) checked++; });
    var percent = total === 0 ? 0 : Math.round((checked / total) * 100);

    if (progressFill) progressFill.style.width = percent + '%';
    if (progressText) progressText.textContent = percent + '% complete (' + checked + '/' + total + ')';
    if (progressBar) {
      progressBar.setAttribute('aria-valuenow', String(percent));
    }
  }

  if (checklist) {
    var state = loadChecklistState();
    var boxes = checklist.querySelectorAll('input[type="checkbox"][data-task]');

    boxes.forEach(function (box) {
      var task = box.getAttribute('data-task');
      if (state[task]) box.checked = true;

      box.addEventListener('change', function () {
        state[task] = box.checked;
        saveChecklistState(state);
        updateProgress();
      });
    });

    updateProgress();

    if (resetChecklistBtn) {
      resetChecklistBtn.addEventListener('click', function () {
        boxes.forEach(function (box) { box.checked = false; });
        state = {};
        saveChecklistState(state);
        updateProgress();
      });
    }
  }

  // ---------- Interview tips rotator ----------
  var tips = [
    {
      title: 'Use the STAR method',
      text: 'When asked a behavioral question, structure your answer as Situation, Task, Action, Result. It keeps your story clear and focused on impact.'
    },
    {
      title: 'Quantify your impact',
      text: 'Numbers make your experience credible. Instead of "helped increase sales," say "supported a campaign that increased sales by 12% in one quarter."'
    },
    {
      title: 'Research the company',
      text: 'Know the company\'s products, customers, competitors, and recent news. Tie your answers to their goals to show genuine interest.'
    },
    {
      title: 'Ask smart questions',
      text: 'Prepare 2-3 thoughtful questions about the team, success metrics, or growth opportunities. It shows curiosity and professionalism.'
    },
    {
      title: 'Know your "why"',
      text: 'Be ready to explain why you chose business, finance, or marketing and how the role fits your skills and long-term goals.'
    },
    {
      title: 'Understand the numbers',
      text: 'For finance and business roles, be comfortable discussing basics like ROI, margins, inflation, and interest rates. It shows commercial awareness.'
    }
  ];

  var tipIndex = 0;
  var tipTitle = document.getElementById('tipTitle');
  var tipText = document.getElementById('tipText');
  var nextTipBtn = document.getElementById('nextTipBtn');

  function renderTip() {
    if (!tipTitle || !tipText) return;
    tipTitle.textContent = tips[tipIndex].title;
    tipText.textContent = tips[tipIndex].text;
  }

  if (nextTipBtn) {
    nextTipBtn.addEventListener('click', function () {
      tipIndex = (tipIndex + 1) % tips.length;
      renderTip();
    });
  }

  // ---------- Back to top ----------
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    function toggleBackToTop() {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Footer year ----------
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
