(function () {
  "use strict";

  const root = document.documentElement;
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

  // Theme toggle (Ivory / Night)
  const savedTheme = localStorage.getItem("qm-theme");
  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
    if (themeBtn) themeBtn.textContent = "Papel marfim";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const isDark = root.getAttribute("data-theme") === "dark";
      if (isDark) {
        root.removeAttribute("data-theme");
        localStorage.setItem("qm-theme", "light");
        themeBtn.textContent = "Modo noite";
      } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("qm-theme", "dark");
        themeBtn.textContent = "Papel marfim";
      }
    });
  }

  // Comfortable font-size adjustment (1.05rem – 1.4rem)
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
