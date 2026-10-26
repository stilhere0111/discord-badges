const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

const titles = ["overview", "games", "stream", "history", "logs"];
let lastStatus = null;

const els = {
  sidebar: $("#sidebar"),
  backdrop: $("#backdrop"),
  menuBtn: $("#menu-btn"),
  navCloseBtn: $("#nav-close-btn"),
  pageTitle: $("#page-title"),
  cookieBanner: $("#cookie-banner"),
  games: $("#stat-games"),
  ghours: $("#stat-ghours"),
  shours: $("#stat-shours"),
  catalog: $("#stat-catalog"),
  viewer: $("#viewer-note"),
  liveStart: $("#btn-live-start"),
  liveStop: $("#btn-live-stop"),
  formGames: $("#form-games"),
  formStream: $("#form-stream"),
  formHistory: $("#form-history"),
  formLive: $("#form-live"),
  log: $("#log"),
  userMenu: $("#user-menu"),
  userMenuBtn: $("#user-menu-btn"),
  userName: $("#user-menu-name"),
  userAvatar: $("#user-avatar"),
  userFallback: $("#user-avatar-fallback"),
};

function fmt(n) {
  return Number(n || 0).toLocaleString(I18n.language);
}

function setSection(id, { push = true } = {}) {
  if (!titles.includes(id)) id = "overview";
  if (push && location.pathname !== `/${id}`) history.pushState({}, "", `/${id}`);
  $$(".nav-item").forEach((btn) => {
    const active = btn.dataset.section === id;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  $$(".section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `section-${id}`);
  });
  els.pageTitle.textContent = I18n.t(id);
  document.title = `${I18n.t(id)} · Mayor Badges`;
  closeSidebar();
  closeUserMenu();
}

function openSidebar() {
  els.sidebar.classList.add("open");
  els.backdrop.hidden = false;
  document.body.classList.add("sidebar-open");
}

function closeSidebar() {
  els.sidebar.classList.remove("open");
  els.backdrop.hidden = true;
  document.body.classList.remove("sidebar-open");
  closeUserMenu();
}

function closeUserMenu() {
  els.userMenu.classList.remove("is-open");
  els.userMenu.dataset.view = "root";
  els.userMenuBtn.setAttribute("aria-expanded", "false");
  $("#language-menu-btn").setAttribute("aria-expanded", "false");
}

function closeSelects(except) {
  $$("[data-select].is-open").forEach((el) => {
    if (el === except) return;
    el.classList.remove("is-open");
    el.querySelector(".select-btn")?.setAttribute("aria-expanded", "false");
  });
}

function wireSelects() {
  $$("[data-select]").forEach((root) => {
    const btn = root.querySelector(".select-btn");
    const label = root.querySelector(".select-label");
    const input = root.querySelector('input[type="hidden"]');
    if (!btn || !label || !input) return;

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = !root.classList.contains("is-open");
      closeSelects(root);
      closeUserMenu();
      root.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    root.addEventListener("keydown", (event) => {
      const options = [...root.querySelectorAll(".select-option")];
      const current = options.indexOf(document.activeElement);
      if (event.key === "Escape") {
        event.stopPropagation();
        closeSelects();
        btn.focus();
        return;
      }
      if (event.key === "Tab") { closeSelects(); return; }
      let next;
      if (event.key === "ArrowDown") next = (current + 1) % options.length;
      if (event.key === "ArrowUp") next = current < 0 ? options.length - 1 : (current - 1 + options.length) % options.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = options.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      closeSelects(root);
      root.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      options[next]?.focus();
    });

    root.querySelectorAll(".select-option").forEach((opt) => {
      opt.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const value = opt.dataset.value || "";
        input.value = value;
        label.dataset.i18n = value;
        label.textContent = I18n.t(value);
        root.querySelectorAll(".select-option").forEach((o) => {
          const active = o === opt;
          o.classList.toggle("is-active", active);
          o.setAttribute("aria-selected", active ? "true" : "false");
        });
        closeSelects();
        btn.focus();
      });
    });
  });

  document.addEventListener("click", () => closeSelects());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSelects();
  });
}

function applyUser(user) {
  const name = user?.tag || user?.username || I18n.t("account");
  const initial = (user?.username || user?.tag || "?").charAt(0).toUpperCase();
  els.userName.textContent = name;
  els.userFallback.textContent = initial;

  if (user?.avatar) {
    els.userAvatar.hidden = false;
    els.userAvatar.src = user.avatar;
    els.userAvatar.onerror = () => {
      els.userAvatar.hidden = true;
      els.userFallback.hidden = false;
    };
    els.userFallback.hidden = true;
  } else {
    els.userAvatar.hidden = true;
    els.userFallback.hidden = false;
  }
}

function applyStatus(st) {
  if (!st) return;
  lastStatus = st;

  applyUser(st.user);
  els.games.textContent = fmt(st.progress?.gamesClaimed);
  els.ghours.textContent = fmt(st.progress?.gameHours);
  els.shours.textContent = fmt(st.progress?.streamHours);
  if (typeof st.catalogSize === "number") {
    els.catalog.textContent = fmt(st.catalogSize);
  } else { els.catalog.textContent = "—"; }

  els.cookieBanner.hidden = Boolean(st.hasCookie);
  els.viewer.textContent = st.hasViewer
    ? I18n.t("viewerLoaded")
    : I18n.t("viewerMissing");

  if (!st.ready) {
    els.liveStart.disabled = true;
    els.liveStop.disabled = !st.live;
  } else if (st.live) {
    els.liveStart.disabled = true;
    els.liveStop.disabled = false;
  } else if (st.busy) {
    els.liveStart.disabled = true;
    els.liveStop.disabled = true;
  } else {
    els.liveStart.disabled = !st.hasViewer;
    els.liveStop.disabled = true;
  }

  for (const form of [els.formGames, els.formStream, els.formHistory]) {
    form.querySelector('button[type="submit"]').disabled = !st.ready || !st.hasCookie || st.busy;
  }

  for (const input of document.querySelectorAll('input[name="guildId"]')) {
    if (!input.value && st.defaults?.guildId) input.value = st.defaults.guildId;
  }
  for (const input of document.querySelectorAll('input[name="channelId"]')) {
    if (!input.value && st.defaults?.channelId) {
      input.value = st.defaults.channelId;
    }
  }
}

function appendLog(entry) {
  if (!entry || entry.level === "clear") {
    els.log.innerHTML = "";
    return;
  }

  if (entry.level === "rule") {
    const hr = document.createElement("div");
    hr.className = "log-rule";
    els.log.appendChild(hr);
    els.log.scrollTop = els.log.scrollHeight;
    return;
  }

  const row = document.createElement("article");
  row.className = `log-row is-${entry.level || "info"}`;

  const time = document.createElement("time");
  time.textContent = entry.t || "";

  const chip = document.createElement("span");
  chip.className = "log-chip";
  chip.dataset.i18n = `log_${entry.level || "info"}`;
  chip.textContent = I18n.t(chip.dataset.i18n);

  const body = document.createElement("p");
  body.textContent = entry.msg || "";

  row.append(time, chip, body);
  els.log.appendChild(row);
  while (els.log.children.length > 400) els.log.firstElementChild.remove();
  els.log.scrollTop = els.log.scrollHeight;
}

async function api(path, opts = {}) {
  const res = await fetch(path, {
    headers: { "content-type": "application/json" },
    ...opts,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  if (data.status) applyStatus(data.status);
  return data;
}

async function refreshStatus() {
  applyStatus(await api("/api/status"));
}

function wireNav() {
  $$(".nav-item").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      setSection(btn.dataset.section);
    });
  });
  const fromUrl = () => setSection(location.pathname.split("/")[1] || "overview", { push: false });
  window.addEventListener("popstate", fromUrl);
  fromUrl();
  els.menuBtn.addEventListener("click", () => {
    if (els.sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  });
  els.navCloseBtn.addEventListener("click", closeSidebar);
  els.backdrop.addEventListener("click", closeSidebar);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });
}

function wireUserMenu() {
  els.userMenuBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const open = !els.userMenu.classList.contains("is-open");
    closeSelects();
    if (open) {
      els.userMenu.classList.add("is-open");
      els.userMenu.dataset.view = "root";
      els.userMenuBtn.setAttribute("aria-expanded", "true");
    } else {
      closeUserMenu();
    }
  });

  $("#user-menu-panel")?.addEventListener("click", (e) => e.stopPropagation());

  document.addEventListener("click", (e) => {
    if (!els.userMenu.contains(e.target)) closeUserMenu();
  });

  $$("[data-open-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.openView;
      els.userMenu.dataset.view = view;
      $("#language-menu-btn").setAttribute("aria-expanded", String(view === "language"));
      if (view === "language") $("#language-options [aria-selected='true']")?.focus();
      else if (btn.dataset.returnFocus) document.getElementById(btn.dataset.returnFocus)?.focus();
    });
  });

  $$(".theme-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(btn.dataset.themeSet, { originEl: btn });
    });
  });

  let saved;
  try { saved = localStorage.getItem("mayor-theme"); } catch {}
  setTheme(saved === "light" || saved === "dark" || saved === "system" ? saved : "system", {
    animate: false,
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (document.documentElement.getAttribute("data-theme-pref") === "system") {
      setTheme("system");
    }
  });
}

function wireForms() {
  els.formGames.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(els.formGames);
    const btn = els.formGames.querySelector("button");
    btn.disabled = true;
    try {
      await api("/api/games", {
        method: "POST",
        body: JSON.stringify({
          count: Number(fd.get("count")) || 0,
          hours: Number(fd.get("hours")) || 1,
        }),
      });
      await refreshStatus();
      setSection("logs");
    } catch (err) {
      appendLog({ t: "", level: "err", msg: err.message });
      setSection("logs");
    } finally {
      if (lastStatus) applyStatus(lastStatus);
      else btn.disabled = false;
    }
  });

  els.formStream.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(els.formStream);
    const btn = els.formStream.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      await api("/api/stream", {
        method: "POST",
        body: JSON.stringify({
          hours: Number(fd.get("hours")) || 5000,
          strategy: fd.get("strategy") || "chunks",
          guildId: String(fd.get("guildId") || ""),
          channelId: String(fd.get("channelId") || ""),
        }),
      });
      await refreshStatus();
      setSection("logs");
    } catch (err) {
      appendLog({ t: "", level: "err", msg: err.message });
      setSection("logs");
    } finally {
      if (lastStatus) applyStatus(lastStatus);
      else btn.disabled = false;
    }
  });

  els.formHistory.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(els.formHistory);
    const btn = els.formHistory.querySelector("button");
    btn.disabled = true;
    try {
      await api("/api/history", {
        method: "POST",
        body: JSON.stringify({ hours: Number(fd.get("hours")) || 500 }),
      });
      await refreshStatus();
      setSection("logs");
    } catch (err) {
      appendLog({ t: "", level: "err", msg: err.message });
      setSection("logs");
    } finally {
      if (lastStatus) applyStatus(lastStatus);
      else btn.disabled = false;
    }
  });

  els.formLive.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(els.formLive);
    els.liveStart.disabled = true;
    try {
      await api("/api/live/start", {
        method: "POST",
        body: JSON.stringify({
          guildId: String(fd.get("guildId") || ""),
          channelId: String(fd.get("channelId") || ""),
        }),
      });
      await refreshStatus();
      setSection("logs");
    } catch (err) {
      appendLog({ t: "", level: "err", msg: err.message });
      els.liveStart.disabled = false;
      setSection("logs");
    }
  });

  els.liveStop.addEventListener("click", async () => {
    els.liveStop.disabled = true;
    try {
      await api("/api/live/stop", { method: "POST", body: "{}" });
      await refreshStatus();
    } catch (err) {
      appendLog({ t: "", level: "err", msg: err.message });
      setSection("logs");
    }
  });

  $("#btn-clear-logs").addEventListener("click", async () => {
    try {
      await api("/api/logs/clear", { method: "POST", body: "{}" });
      els.log.innerHTML = "";
    } catch (err) {
      appendLog({ t: "", level: "err", msg: err.message });
    }
  });
}

function connectLogs() {
  const es = new EventSource("/api/events");
  es.onopen = () => refreshStatus().catch(() => {});
  es.onmessage = (ev) => {
    try {
      appendLog(JSON.parse(ev.data));
    } catch {}
  };
  es.onerror = () => {};
}

document.addEventListener("i18n:changed", () => {
  const section = location.pathname.split("/")[1] || "overview";
  els.pageTitle.textContent = I18n.t(section);
  document.title = `${I18n.t(section)} · Mayor Badges`;
  if (lastStatus) applyStatus(lastStatus);
});
I18n.init();
wireNav();
wireUserMenu();
wireSelects();
wireForms();
connectLogs();
refreshStatus().catch((err) => {
  appendLog({ t: "", level: "err", msg: err.message });
});
setInterval(() => {
  refreshStatus().catch(() => {});
}, 5000);
