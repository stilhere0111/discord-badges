function resolveTheme(pref) {
  if (pref === "light" || pref === "dark") return pref;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function syncThemeChoices(pref) {
  $$(".theme-choice").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeSet === pref);
  });
}

function themeOriginPoint(originEl) {
  if (originEl?.getBoundingClientRect) {
    const r = originEl.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

function themeCoverRadius(x, y) {
  const dx = Math.max(x, window.innerWidth - x);
  const dy = Math.max(y, window.innerHeight - y);
  return Math.ceil(Math.hypot(dx, dy));
}

function applyThemeState(pref, resolved) {
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  root.setAttribute("data-theme-pref", pref);
  try { localStorage.setItem("mayor-theme", pref); } catch {}
  syncThemeChoices(pref);
}

function animateThemeSwap(resolved, originEl, apply) {
  const { x, y } = themeOriginPoint(originEl);
  const radius = themeCoverRadius(x, y);
  const root = document.documentElement;
  root.style.setProperty("--theme-x", `${x}px`);
  root.style.setProperty("--theme-y", `${y}px`);
  root.style.setProperty("--theme-r", `${radius}px`);

  if (typeof document.startViewTransition === "function") {
    const transition = document.startViewTransition(apply);
    activeTransition = transition;
    return transition.finished.catch(() => {}).finally(() => {
      root.style.removeProperty("--theme-x");
      root.style.removeProperty("--theme-y");
      root.style.removeProperty("--theme-r");
    });
  }

  const layer = document.createElement("div");
  layer.className = "theme-ripple";
  layer.style.setProperty("--theme-x", `${x}px`);
  layer.style.setProperty("--theme-y", `${y}px`);
  layer.style.setProperty("--theme-r", `${radius}px`);
  layer.style.background = resolved === "light" ? "#ffffff" : "#000000";
  document.body.appendChild(layer);

  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      layer.classList.add("is-expanding");
      window.setTimeout(() => {
        apply();
        layer.classList.add("is-fading");
        window.setTimeout(() => {
          layer.remove();
          root.style.removeProperty("--theme-x");
          root.style.removeProperty("--theme-y");
          root.style.removeProperty("--theme-r");
          resolve();
        }, 220);
      }, 420);
    });
  });
}

let activeTransition = null;
let pendingTheme = Promise.resolve();

function performTheme(pref, { animate = true, originEl = null } = {}) {
  const next = pref === "light" || pref === "dark" || pref === "system" ? pref : "system";
  const resolved = resolveTheme(next);
  const root = document.documentElement;
  const changed = root.getAttribute("data-theme") !== resolved;
  const apply = () => applyThemeState(next, resolved);

  if (
    !animate ||
    !changed ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    apply();
    return;
  }

  return animateThemeSwap(resolved, originEl, apply);
}

function setTheme(pref, options = {}) {
  activeTransition?.skipTransition();
  pendingTheme = pendingTheme.catch(() => {}).then(() => performTheme(pref, options));
  return pendingTheme;
}
