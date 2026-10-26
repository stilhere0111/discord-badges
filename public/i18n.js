const I18n = (() => {
  const languages = [
    { code: "en", native: "English" },
    { code: "ar", native: "العربية" },
    { code: "ku", native: "کوردی" },
    { code: "tr", native: "Türkçe" },
    { code: "fa", native: "فارسی" },
    { code: "fr", native: "Français" },
    { code: "de", native: "Deutsch" },
    { code: "es", native: "Español" },
    { code: "pt", native: "Português" },
    { code: "ru", native: "Русский" },
    { code: "zh", native: "中文" },
    { code: "ja", native: "日本語" },
    { code: "hi", native: "हिन्दी" },
    { code: "it", native: "Italiano" },
    { code: "nl", native: "Nederlands" },
  ];
  let language = "en";
  let catalog = {};
  let fallback = {};
  let sequence = 0;
  const cache = new Map();

  const t = (key) => catalog[key] ?? fallback[key] ?? key;
  const flagUrl = (code) => `/assets/flags/${code}.svg`;
  const meta = (code) => languages.find((l) => l.code === code) || languages[0];

  async function pack(code) {
    if (cache.has(code)) return cache.get(code);
    const response = await fetch(`/locales/${code}.json`);
    if (!response.ok) throw new Error(`Language unavailable: ${code}`);
    const data = await response.json();
    cache.set(code, data);
    return data;
  }

  function apply() {
    document.documentElement.lang = language;
    document.documentElement.dir = ["ar", "ku", "fa"].includes(language) ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    const current = meta(language);
    const flag = document.querySelector("#language-current-flag");
    const label = document.querySelector("#language-current");
    if (flag) {
      flag.src = flagUrl(language);
      flag.alt = "";
    }
    if (label) {
      label.textContent = current.native;
      label.lang = language;
      label.dir = "auto";
    }

    document.querySelectorAll("[data-language]").forEach((button) => {
      const active = button.dataset.language === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    document.dispatchEvent(new CustomEvent("i18n:changed"));
  }

  async function setLanguage(code) {
    if (!languages.some((l) => l.code === code)) code = "en";
    const request = ++sequence;
    const data = await pack(code);
    if (request !== sequence) return;
    catalog = data;
    language = code;
    try {
      localStorage.setItem("mayor-lang", code);
    } catch {}
    apply();
  }

  async function init() {
    const list = document.querySelector("#language-options");
    for (const lang of languages) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "user-menu-item language-choice";
      button.dataset.language = lang.code;
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", String(lang.code === language));
      button.tabIndex = lang.code === language ? 0 : -1;

      const flag = document.createElement("img");
      flag.className = "lang-flag";
      flag.src = flagUrl(lang.code);
      flag.alt = "";
      flag.loading = "lazy";
      flag.decoding = "async";

      const label = document.createElement("span");
      label.textContent = lang.native;
      label.lang = lang.code;
      label.dir = "auto";

      button.append(flag, label);
      button.addEventListener("click", async () => {
        try {
          await setLanguage(lang.code);
          if (language !== lang.code) return;
          document.querySelector("#user-menu").dataset.view = "root";
          const trigger = document.querySelector("#language-menu-btn");
          trigger.setAttribute("aria-expanded", "false");
          trigger.focus();
        } catch (err) {
          appendLog({ level: "err", msg: err.message });
        }
      });
      list.append(button);
    }

    list.addEventListener("keydown", (event) => {
      const choices = [...list.querySelectorAll('[role="option"]')];
      const current = choices.indexOf(document.activeElement);
      let next;
      if (event.key === "ArrowDown") next = (current + 1) % choices.length;
      if (event.key === "ArrowUp") next = (current - 1 + choices.length) % choices.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = choices.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      choices[next].focus();
    });

    let saved = "en";
    try {
      saved = localStorage.getItem("mayor-lang") || "en";
    } catch {}
    try {
      fallback = await pack("en");
      await setLanguage(saved);
    } catch (err) {
      catalog = fallback;
      language = "en";
      if (Object.keys(fallback).length) apply();
      appendLog({ level: "err", msg: err.message });
    }
  }

  return {
    t,
    init,
    setLanguage,
    get language() {
      return language;
    },
  };
})();
