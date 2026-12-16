(() => {
  const buttons = Array.from(document.querySelectorAll("[data-lang]"));
  const text = Array.from(document.querySelectorAll("[data-en][data-de]"));
  function setLanguage(lang) {
    if (lang !== "en" && lang !== "de") lang = "en";
    document.documentElement.lang = lang;
    text.forEach(el => { el.textContent = el.dataset[lang]; });
    buttons.forEach(el => {
      const active = el.dataset.lang === lang;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    try { sessionStorage.setItem("portfolio-language", lang); } catch {}
  }
  buttons.forEach(el => el.addEventListener("click", () => setLanguage(el.dataset.lang)));
  try {
    const saved = sessionStorage.getItem("portfolio-language");
    if (saved === "de") setLanguage("de");
  } catch {}
})();
