(function () {
  "use strict";

  const root = document.documentElement;
  const lang = (root.lang || "pt-BR").slice(0, 2).toLowerCase();
  const labels = {
    pt: { night: "Modo noite", paper: "Papel marfim" },
    en: { night: "Night mode", paper: "Ivory paper" },
    es: { night: "Modo noche", paper: "Papel marfil" }
  };
  const T = labels[lang] || labels.pt;

  const progressBar = document.getElementById("reading-progress");
  const themeBtn = document.getElementById("toggle-theme");
  const incBtn = document.getElementById("font-increase");
  const decBtn = document.getElementById("font-decrease");

  // Subtle reading progress bar
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || root.scrollTop;
    const docHeight = root.scrollHeight - root.clientHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = pct.toFixed(2) + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  // Theme toggle (Ivory / Night), localized per edition
  function syncThemeBtn() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark ? T.paper : T.night;
  }

  const savedTheme = localStorage.getItem("qm-theme");
  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  }
  syncThemeBtn();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const isDark = root.getAttribute("data-theme") === "dark";
      if (isDark) {
        root.removeAttribute("data-theme");
        localStorage.setItem("qm-theme", "light");
      } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("qm-theme", "dark");
      }
      syncThemeBtn();
    });
  }

  // Comfortable font-size adjustment (1.0rem – 1.4rem)
  let currentSize = parseFloat(localStorage.getItem("qm-font-size") || "1.1875");
  if (Number.isNaN(currentSize) || currentSize < 1.0 || currentSize > 1.45) {
    currentSize = 1.1875;
  }

  function applySize() {
    root.style.setProperty("--body-size", currentSize.toFixed(4) + "rem");
    localStorage.setItem("qm-font-size", currentSize.toFixed(4));
  }
  applySize();

  if (incBtn) {
    incBtn.addEventListener("click", function () {
      currentSize = Math.min(1.4, currentSize + 0.0625);
      applySize();
    });
  }

  if (decBtn) {
    decBtn.addEventListener("click", function () {
      currentSize = Math.max(1.0, currentSize - 0.0625);
      applySize();
    });
  }
})();
