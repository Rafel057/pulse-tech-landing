(() => {
  "use strict";

  const THEME_STORAGE_KEY = "pulse_theme_v2";
  const THEME_COLORS = {
    dark: "#0E0F11",
    light: "#FAF9F6"
  };

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_err) {
      // Ignore storage restrictions
    }
    return "dark";
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_err) {
      // Ignore storage restrictions
    }
  }

  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const themeColorMeta = document.getElementById("meta-theme-color");

    function applyTheme(theme, persist) {
      const nextTheme = theme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);

      if (themeColorMeta) {
        themeColorMeta.setAttribute("content", THEME_COLORS[nextTheme]);
      }

      if (toggleBtn) {
        const isDark = nextTheme === "dark";
        toggleBtn.setAttribute(
          "aria-label",
          isDark ? "Ativar tema claro" : "Ativar tema escuro"
        );
        toggleBtn.setAttribute("aria-pressed", String(!isDark));
      }

      if (persist) {
        saveTheme(nextTheme);
      }
    }

    applyTheme(getSavedTheme(), false);

    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  const REGION_DATA = {
    "sa-east": {
      probeLabel: "Sonda: sa-east-1 (São Paulo)",
      summary: "4 de 4 serviços operacionais",
      footerNote: "Intervalo: 60s · Último incidente há 42 dias",
      maintenanceDayIndex: 17,
      services: {
        "api-principal": { latency: "24 ms", uptime: "99,98%" },
        "banco-producao": { latency: "8 ms", uptime: "99,99%" },
        "fila-pagamentos": { latency: "41 ms", uptime: "99,95%" },
        "backup-diario": { latency: "1m 14s", uptime: "100,0%" }
      }
    },
    "us-east": {
      probeLabel: "Sonda: us-east-1 (Virgínia)",
      summary: "4 de 4 serviços operacionais",
      footerNote: "Intervalo: 60s · Último incidente há 61 dias",
      maintenanceDayIndex: 11,
      services: {
        "api-principal": { latency: "118 ms", uptime: "99,97%" },
        "banco-producao": { latency: "104 ms", uptime: "99,99%" },
        "fila-pagamentos": { latency: "132 ms", uptime: "99,96%" },
        "backup-diario": { latency: "1m 14s", uptime: "100,0%" }
      }
    },
    "eu-west": {
      probeLabel: "Sonda: eu-central-1 (Frankfurt)",
      summary: "4 de 4 serviços operacionais",
      footerNote: "Intervalo: 60s · Último incidente há 54 dias",
      maintenanceDayIndex: 22,
      services: {
        "api-principal": { latency: "184 ms", uptime: "99,96%" },
        "banco-producao": { latency: "169 ms", uptime: "99,98%" },
        "fila-pagamentos": { latency: "196 ms", uptime: "99,94%" },
        "backup-diario": { latency: "1m 14s", uptime: "100,0%" }
      }
    }
  };

  function renderUptimeBars(container, maintenanceIndex) {
    if (!container) return;
    const fragment = document.createDocumentFragment();
    const totalDays = 30;

    for (let i = 0; i < totalDays; i += 1) {
      const bar = document.createElement("span");
      const daysAgo = totalDays - 1 - i;
      const isMaintenance = i === maintenanceIndex;
      bar.className = isMaintenance
        ? "uptime-bar uptime-bar--maintenance"
        : "uptime-bar";

      const dayLabel = daysAgo === 0 ? "Hoje" : `Há ${daysAgo} dias`;
      bar.title = isMaintenance
        ? `${dayLabel}: manutenção programada concluída`
        : `${dayLabel}: 100% operacional`;

      fragment.appendChild(bar);
    }

    container.textContent = "";
    container.appendChild(fragment);
  }

  function initStatusPanel() {
    const regionButtons = document.querySelectorAll("[data-region]");
    const summaryEl = document.getElementById("status-summary");
    const regionMetaEl = document.getElementById("status-region-meta");
    const lastCheckEl = document.getElementById("status-last-check");
    const barsContainer = document.getElementById("uptime-bars");

    if (!regionButtons.length) return;

    function applyRegion(regionKey) {
      const data = REGION_DATA[regionKey];
      if (!data) return;

      regionButtons.forEach((btn) => {
        const active = btn.dataset.region === regionKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (summaryEl) summaryEl.textContent = data.summary;
      if (regionMetaEl) regionMetaEl.textContent = data.probeLabel;
      if (lastCheckEl) lastCheckEl.textContent = data.footerNote;

      Object.entries(data.services).forEach(([serviceId, metrics]) => {
        const latencyCell = document.querySelector(`[data-service-latency="${serviceId}"]`);
        const uptimeCell = document.querySelector(`[data-service-uptime="${serviceId}"]`);
        if (latencyCell) latencyCell.textContent = metrics.latency;
        if (uptimeCell) uptimeCell.textContent = metrics.uptime;
      });

      renderUptimeBars(barsContainer, data.maintenanceDayIndex);
    }

    regionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyRegion(btn.dataset.region);
      });
    });

    applyRegion("sa-east");
  }

  function initBillingToggle() {
    const buttons = document.querySelectorAll("[data-billing]");
    const amounts = document.querySelectorAll(".plan-amount");
    const notes = document.querySelectorAll(".plan-billing-note");

    if (!buttons.length) return;

    function setBillingMode(mode) {
      const isAnnual = mode === "annual";

      buttons.forEach((btn) => {
        const active = btn.dataset.billing === mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      amounts.forEach((el) => {
        const value = isAnnual ? el.dataset.priceAnnual : el.dataset.priceMonthly;
        if (value) el.textContent = value;
      });

      notes.forEach((el) => {
        const text = isAnnual ? el.dataset.noteAnnual : el.dataset.noteMonthly;
        if (text) el.textContent = text;
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setBillingMode(btn.dataset.billing);
      });
    });
  }

  function initFaqAccordion() {
    const triggers = document.querySelectorAll(".faq-trigger");
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";

        triggers.forEach((otherTrigger) => {
          const panelId = otherTrigger.getAttribute("aria-controls");
          const panel = panelId ? document.getElementById(panelId) : null;
          otherTrigger.setAttribute("aria-expanded", "false");
          if (panel) panel.hidden = true;
        });

        if (!isExpanded) {
          const targetId = trigger.getAttribute("aria-controls");
          const targetPanel = targetId ? document.getElementById(targetId) : null;
          trigger.setAttribute("aria-expanded", "true");
          if (targetPanel) targetPanel.hidden = false;
        }
      });
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    function closeMenu() {
      drawer.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Abrir menu de navegação");
    }

    function openMenu() {
      drawer.hidden = false;
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.setAttribute("aria-label", "Fechar menu de navegação");
    }

    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    drawer.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && !drawer.hidden) {
        closeMenu();
      }
    });
  }

  function initDemoModal() {
    const backdrop = document.getElementById("demo-modal");
    const dialog = backdrop ? backdrop.querySelector(".modal-dialog") : null;
    const formView = document.getElementById("modal-form-view");
    const successView = document.getElementById("modal-success-view");
    const form = document.getElementById("demo-form");
    const closeBtn = document.getElementById("modal-close-btn");

    if (!backdrop || !dialog || !form || !formView || !successView) return;

    const nameInput = document.getElementById("input-name");
    const emailInput = document.getElementById("input-email");
    const companyInput = document.getElementById("input-company");
    const planSelect = document.getElementById("input-plan");

    const confirmName = document.getElementById("confirm-name");
    const confirmEmail = document.getElementById("confirm-email");
    const confirmPlan = document.getElementById("confirm-plan");
    const confirmProtocol = document.getElementById("confirm-protocol");

    let lastFocusedElement = null;

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (!input || !errorEl) return;

      if (message) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    }

    function clearErrors() {
      setFieldError(nameInput, "error-name", "");
      setFieldError(emailInput, "error-email", "");
      setFieldError(companyInput, "error-company", "");
    }

    function validateField(input) {
      if (!input) return true;
      const value = input.value.trim();

      if (input === nameInput) {
        if (value.length < 2) {
          setFieldError(nameInput, "error-name", "Informe seu nome completo.");
          return false;
        }
        setFieldError(nameInput, "error-name", "");
        return true;
      }

      if (input === emailInput) {
        if (!EMAIL_REGEX.test(value)) {
          setFieldError(emailInput, "error-email", "Informe um e-mail corporativo válido.");
          return false;
        }
        setFieldError(emailInput, "error-email", "");
        return true;
      }

      if (input === companyInput) {
        if (value.length < 2) {
          setFieldError(companyInput, "error-company", "Informe o nome da empresa.");
          return false;
        }
        setFieldError(companyInput, "error-company", "");
        return true;
      }

      return true;
    }

    function generateProtocol() {
      const code = Math.floor(1000 + Math.random() * 9000);
      return `PLS-2025-${code}`;
    }

    function getFocusableElements() {
      const selector = [
        'button:not([disabled])',
        'input:not([disabled])',
        'select:not([disabled])',
        'textarea:not([disabled])',
        'a[href]',
        '[tabindex]:not([tabindex="-1"])'
      ].join(", ");

      return Array.from(dialog.querySelectorAll(selector)).filter((el) => {
        return !el.closest("[hidden]") && el.offsetParent !== null;
      });
    }

    function openModal(planName, triggerEl) {
      lastFocusedElement = triggerEl || document.activeElement;

      form.reset();
      clearErrors();
      formView.hidden = false;
      successView.hidden = true;

      if (planName && planSelect) {
        const hasOption = Array.from(planSelect.options).some(
          (opt) => opt.value === planName
        );
        if (hasOption) {
          planSelect.value = planName;
        }
      }

      backdrop.hidden = false;
      document.body.classList.add("modal-open");

      if (nameInput) {
        nameInput.focus();
      }
    }

    function closeModal() {
      backdrop.hidden = true;
      document.body.classList.remove("modal-open");

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }

    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.dataset.plan || "Equipe", btn);
      });
    });

    backdrop.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeModal);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (backdrop.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusables = getFocusableElements();
        if (!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    [nameInput, emailInput, companyInput].forEach((input) => {
      if (!input) return;
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          validateField(input);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const validName = validateField(nameInput);
      const validEmail = validateField(emailInput);
      const validCompany = validateField(companyInput);

      if (!validName || !validEmail || !validCompany) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const fullName = nameInput.value.trim();
      const firstName = fullName.split(/\s+/)[0];

      if (confirmName) confirmName.textContent = firstName;
      if (confirmEmail) confirmEmail.textContent = emailInput.value.trim();
      if (confirmPlan) confirmPlan.textContent = planSelect ? planSelect.value : "Equipe";
      if (confirmProtocol) confirmProtocol.textContent = generateProtocol();

      formView.hidden = true;
      successView.hidden = false;

      const doneBtn = successView.querySelector("[data-close-modal]");
      if (doneBtn) doneBtn.focus();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initStatusPanel();
    initBillingToggle();
    initFaqAccordion();
    initMobileMenu();
    initDemoModal();
  });
})();
