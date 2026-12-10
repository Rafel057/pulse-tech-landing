/**
 * PulseTech Landing Page — Interactive Behavior & Live Telemetry Simulation
 */
(function () {
  'use strict';

  /* ========================================================================
     1. Sticky Navbar Scroll Effect & Mobile Drawer
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileClose = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  function updateNavbarScroll() {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 18);
  }

  function setMobileMenu(open) {
    if (!mobileDrawer || !mobileBackdrop || !mobileToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileBackdrop.hidden = !open;
    document.body.classList.toggle('no-scroll', open);
  }

  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('is-open');
      setMobileMenu(!isOpen);
    });
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', () => setMobileMenu(false));
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => setMobileMenu(false));
  }

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* ========================================================================
     2. Live Telemetry Dashboard Preview (Simulated Real-Time Metrics + SVG)
     ======================================================================== */
  const CLUSTERS = {
    'br-sp': {
      uptime: '99,99%',
      baseLatency: 18,
      variance: 5,
      rpsBase: 14.8,
      heals: 42,
      events: [
        { tag: 'AUTO-HEAL', tone: 'emerald', msg: 'Cluster api-gateway-03 rebalanceado em 1,1s' },
        { tag: 'IA-ALERTA', tone: 'indigo', msg: 'Pico de IOPS absorvido em pg-primary-sp' },
        { tag: 'AUTO-HEAL', tone: 'emerald', msg: 'Cache Redis-02 otimizado sem perda de sessão' },
        { tag: 'ZERO-TRUST', tone: 'indigo', msg: 'Certificado TLS renovado no edge GRU-01' }
      ]
    },
    'us-east': {
      uptime: '99,98%',
      baseLatency: 26,
      variance: 6,
      rpsBase: 22.4,
      heals: 67,
      events: [
        { tag: 'AUTO-HEAL', tone: 'emerald', msg: 'Auto-scaling +4 réplicas em checkout-worker' },
        { tag: 'IA-ALERTA', tone: 'indigo', msg: 'Latência de fila SQS estabilizada em 840ms' },
        { tag: 'ZERO-TRUST', tone: 'indigo', msg: 'Tráfego anômalo bloqueado no WAF IAD-04' }
      ]
    },
    'eu-west': {
      uptime: '100,0%',
      baseLatency: 21,
      variance: 4,
      rpsBase: 11.2,
      heals: 29,
      events: [
        { tag: 'AUTO-HEAL', tone: 'emerald', msg: 'Failover preventivo executado em auth-edge-eu' },
        { tag: 'IA-ALERTA', tone: 'indigo', msg: 'Consumo de heap normalizado no nó FRA-02' },
        { tag: 'AUTO-HEAL', tone: 'emerald', msg: 'Pool de conexões reciclado sem downtime' }
      ]
    }
  };

  let activeClusterKey = 'br-sp';
  let eventCursor = 0;
  let chartPoints = [19, 17, 21, 18, 16, 20, 17, 19, 15, 18, 17, 18];

  const kpiUptime = document.getElementById('kpi-uptime');
  const kpiLatency = document.getElementById('kpi-latency');
  const kpiLatencyDelta = document.getElementById('kpi-latency-delta');
  const kpiHeals = document.getElementById('kpi-heals');
  const kpiRps = document.getElementById('kpi-rps');
  const chartLine = document.getElementById('chart-line');
  const chartArea = document.getElementById('chart-area');
  const chartDot = document.getElementById('chart-dot');
  const uptimeStrip = document.getElementById('uptime-strip');
  const telemetryLog = document.getElementById('telemetry-log');

  function renderUptimeStrip() {
    if (!uptimeStrip) return;
    uptimeStrip.innerHTML = '';
    for (let i = 0; i < 24; i += 1) {
      const bar = document.createElement('span');
      const isMinorSpike = i === 9 || i === 18;
      bar.className = isMinorSpike ? 'uptime-bar uptime-bar--warn' : 'uptime-bar';
      bar.title = isMinorSpike ? 'Janela ' + (i + 1) + ': pico mitigado automaticamente' : 'Janela ' + (i + 1) + ': 100% operacional';
      uptimeStrip.appendChild(bar);
    }
  }

  function renderLatencyChart(points) {
    if (!chartLine || !chartArea || !chartDot) return;
    const width = 412;
    const height = 114;
    const minVal = 8;
    const maxVal = 42;
    const stepX = width / (points.length - 1);

    const coords = points.map((val, idx) => {
      const clamped = Math.max(minVal, Math.min(maxVal, val));
      const normalized = (clamped - minVal) / (maxVal - minVal);
      const x = Math.round(idx * stepX * 10) / 10;
      const y = Math.round((height - normalized * 86 - 12) * 10) / 10;
      return { x, y };
    });

    let linePath = 'M ' + coords[0].x + ' ' + coords[0].y;
    for (let i = 1; i < coords.length; i += 1) {
      const prev = coords[i - 1];
      const curr = coords[i];
      const midX = Math.round(((prev.x + curr.x) / 2) * 10) / 10;
      linePath += ' Q ' + prev.x + ' ' + prev.y + ', ' + midX + ' ' + ((prev.y + curr.y) / 2);
      if (i === coords.length - 1) {
        linePath += ' T ' + curr.x + ' ' + curr.y;
      }
    }

    const last = coords[coords.length - 1];
    const areaPath = linePath + ' L ' + last.x + ' 124 L 0 124 Z';

    chartLine.setAttribute('d', linePath);
    chartArea.setAttribute('d', areaPath);
    chartDot.setAttribute('cx', String(last.x));
    chartDot.setAttribute('cy', String(last.y));
  }

  function updateTelemetryTick(pushLog) {
    const cluster = CLUSTERS[activeClusterKey];
    if (!cluster) return;

    const delta = Math.round((Math.random() * 2 - 1) * cluster.variance);
    const nextLatency = Math.max(10, cluster.baseLatency + delta);
    const nextRps = (cluster.rpsBase + (Math.random() * 1.4 - 0.7)).toFixed(1).replace('.', ',');

    chartPoints = chartPoints.slice(1).concat(nextLatency);
    renderLatencyChart(chartPoints);

    if (kpiUptime) kpiUptime.textContent = cluster.uptime;
    if (kpiLatency) kpiLatency.textContent = nextLatency + ' ms';
    if (kpiLatencyDelta) {
      kpiLatencyDelta.textContent = nextLatency <= cluster.baseLatency + 2 ? 'Ótimo' : 'Estável';
    }
    if (kpiRps) kpiRps.textContent = nextRps + 'k req/s';
    if (kpiHeals) kpiHeals.textContent = String(cluster.heals);

    if (pushLog && telemetryLog) {
      const nextEv = cluster.events[eventCursor % cluster.events.length];
      eventCursor += 1;

      const li = document.createElement('li');
      const tagClass = nextEv.tone === 'emerald' ? 'log-tag--emerald' : 'log-tag--indigo';
      li.innerHTML =
        '<span class="log-tag ' + tagClass + ' mono">' + nextEv.tag + '</span>' +
        '<span class="log-msg">' + nextEv.msg + '</span>' +
        '<span class="log-time mono">agora</span>';

      const firstExisting = telemetryLog.querySelector('li');
      if (firstExisting) {
        const oldTime = firstExisting.querySelector('.log-time');
        if (oldTime) oldTime.textContent = '-4s';
      }

      telemetryLog.prepend(li);
      while (telemetryLog.children.length > 2) {
        telemetryLog.removeChild(telemetryLog.lastElementChild);
      }
    }
  }

  document.querySelectorAll('.cluster-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-cluster');
      if (!key || !CLUSTERS[key]) return;
      activeClusterKey = key;

      document.querySelectorAll('.cluster-tab').forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      const base = CLUSTERS[key].baseLatency;
      chartPoints = Array.from({ length: 12 }, () => base + Math.round((Math.random() * 2 - 1) * 3));
      updateTelemetryTick(true);
    });
  });

  renderUptimeStrip();
  renderLatencyChart(chartPoints);

  let telemetryCounter = 0;
  setInterval(() => {
    telemetryCounter += 1;
    updateTelemetryTick(telemetryCounter % 2 === 0);
  }, 2400);

  /* ========================================================================
     3. Bento Card Cursor Spotlight Effect
     ======================================================================== */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', event.clientX - rect.left + 'px');
      card.style.setProperty('--mouse-y', event.clientY - rect.top + 'px');
    });
  });

  /* ========================================================================
     4. Scroll Reveal & Animated Metric Counters (IntersectionObserver)
     ======================================================================== */
  const revealElements = document.querySelectorAll('[data-reveal]');
  const counterElements = document.querySelectorAll('.counter');

  function formatPtNumber(value, decimals) {
    return value.toLocaleString('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1400;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = formatPtNumber(current, decimals);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = formatPtNumber(target, decimals);
      }
    }

    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counterElements.forEach((el) => counterObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    counterElements.forEach((el) => animateCounter(el));
  }

  /* ========================================================================
     5. Interactive Pricing Monthly / Annual Toggle (-20% Animated)
     ======================================================================== */
  const billingSwitch = document.getElementById('billing-switch');
  const labelMonthly = document.getElementById('label-monthly');
  const labelAnnual = document.getElementById('label-annual');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const billingNotes = document.querySelectorAll('.pricing-card__billing-note');

  let isAnnualBilling = false;

  function animatePriceValue(el, fromVal, toVal) {
    const duration = 360;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(fromVal + (toVal - fromVal) * eased);
      el.textContent = current.toLocaleString('pt-BR');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = toVal.toLocaleString('pt-BR');
      }
    }

    requestAnimationFrame(step);
  }

  function setBillingCycle(annual) {
    if (isAnnualBilling === annual) return;
    isAnnualBilling = annual;

    if (billingSwitch) {
      billingSwitch.setAttribute('aria-checked', String(annual));
    }
    if (labelMonthly) labelMonthly.classList.toggle('is-active', !annual);
    if (labelAnnual) labelAnnual.classList.toggle('is-active', annual);

    priceAmounts.forEach((el) => {
      const monthly = parseInt(el.dataset.monthly || '0', 10);
      const annualPrice = parseInt(el.dataset.annual || '0', 10);
      const fromVal = annual ? monthly : annualPrice;
      const toVal = annual ? annualPrice : monthly;
      animatePriceValue(el, fromVal, toVal);
    });

    billingNotes.forEach((note, idx) => {
      if (annual) {
        note.textContent = note.dataset.savingsNote || 'Faturamento anual com 20% OFF';
      } else {
        note.textContent = idx === 2 ? 'A partir de • Cobrança mensal' : 'Cobrança mensal sem fidelidade';
      }
    });
  }

  if (billingSwitch) {
    billingSwitch.addEventListener('click', () => setBillingCycle(!isAnnualBilling));
  }
  if (labelMonthly) {
    labelMonthly.addEventListener('click', () => setBillingCycle(false));
  }
  if (labelAnnual) {
    labelAnnual.addEventListener('click', () => setBillingCycle(true));
  }

  /* ========================================================================
     6. Accessible FAQ Accordion
     ======================================================================== */
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      // Close sibling items for clean single-open accordion feel
      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanelId = other.getAttribute('aria-controls');
          const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
          if (otherPanel) otherPanel.classList.remove('is-open');
        }
      });

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.classList.toggle('is-open', !expanded);
      }
    });
  });

  /* ========================================================================
     7. Interactive Demo Request Modal & Validation
     ======================================================================== */
  const modal = document.getElementById('demo-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalDoneBtn = document.getElementById('modal-done-btn');
  const modalFormView = document.getElementById('modal-form-view');
  const modalSuccessView = document.getElementById('modal-success-view');
  const demoForm = document.getElementById('demo-form');

  const inputName = document.getElementById('lead-name');
  const inputEmail = document.getElementById('lead-email');
  const inputCompany = document.getElementById('lead-company');
  const selectPlan = document.getElementById('lead-plan');

  const errName = document.getElementById('error-name');
  const errEmail = document.getElementById('error-email');
  const errCompany = document.getElementById('error-company');

  let lastFocusedTrigger = null;

  function clearFieldError(input, errEl) {
    if (input) input.classList.remove('is-invalid');
    if (errEl) errEl.textContent = '';
  }

  function showFieldError(input, errEl, message) {
    if (input) input.classList.add('is-invalid');
    if (errEl) errEl.textContent = message;
  }

  function resetModalState() {
    if (modalFormView) modalFormView.hidden = false;
    if (modalSuccessView) modalSuccessView.hidden = true;
    if (demoForm) demoForm.reset();
    clearFieldError(inputName, errName);
    clearFieldError(inputEmail, errEmail);
    clearFieldError(inputCompany, errCompany);
  }

  function openDemoModal(preselectedPlan) {
    if (!modal) return;
    setMobileMenu(false);
    resetModalState();

    if (selectPlan && preselectedPlan) {
      selectPlan.value = preselectedPlan;
    }

    lastFocusedTrigger = document.activeElement;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      if (inputName) inputName.focus();
    });
  }

  function closeDemoModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    setTimeout(() => {
      modal.hidden = true;
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    }, 240);
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan') || 'Pro';
      openDemoModal(plan);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeDemoModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeDemoModal);

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeDemoModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && !modal.hidden) closeDemoModal();
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) setMobileMenu(false);
    }
  });

  [
    [inputName, errName],
    [inputEmail, errEmail],
    [inputCompany, errCompany]
  ].forEach(([field, err]) => {
    if (field) {
      field.addEventListener('input', () => clearFieldError(field, err));
    }
  });

  if (demoForm) {
    demoForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameVal = inputName ? inputName.value.trim() : '';
      const emailVal = inputEmail ? inputEmail.value.trim() : '';
      const companyVal = inputCompany ? inputCompany.value.trim() : '';
      const planVal = selectPlan ? selectPlan.value : 'Pro';

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (nameVal.length < 3) {
        showFieldError(inputName, errName, 'Informe seu nome completo.');
        isValid = false;
      }

      if (!emailRegex.test(emailVal)) {
        showFieldError(inputEmail, errEmail, 'Digite um e-mail corporativo válido.');
        isValid = false;
      }

      if (companyVal.length < 2) {
        showFieldError(inputCompany, errCompany, 'Informe o nome da sua empresa.');
        isValid = false;
      }

      if (!isValid) return;

      const protocol = 'PT-' + String(Math.floor(10000 + Math.random() * 89999));
      const cycleLabel = isAnnualBilling ? 'Anual (-20%)' : 'Mensal';

      const sName = document.getElementById('success-name');
      const sEmail = document.getElementById('success-email');
      const sCompany = document.getElementById('success-company');
      const sPlan = document.getElementById('success-plan');
      const sProtocol = document.getElementById('success-protocol');

      if (sName) sName.textContent = nameVal.split(' ')[0];
      if (sEmail) sEmail.textContent = emailVal;
      if (sCompany) sCompany.textContent = companyVal;
      if (sPlan) sPlan.textContent = planVal + ' • ' + cycleLabel;
      if (sProtocol) sProtocol.textContent = protocol;

      if (modalFormView) modalFormView.hidden = true;
      if (modalSuccessView) modalSuccessView.hidden = false;
    });
  }

  /* ========================================================================
     8. Footer Current Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
