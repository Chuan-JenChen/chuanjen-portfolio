/**
 * Chuan-Jen Chen — Editorial Split-Screen Portfolio Runtime
 * Minimal, zero-dependency: i18n, theme toggle, ScrollSpy nav, inline project accordions, email copy.
 */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("cj_lang") || "zh",
    theme: localStorage.getItem("cj_theme") || "dark",
    openProjects: { 0: true }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key) => (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || key;
  const pick = (obj) => (typeof obj === "string" ? obj : obj[state.lang] || obj.zh);
  const esc = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cj_theme", theme);
    const btn = $("#themeToggle");
    if (btn) btn.textContent = theme === "dark" ? t("themeToLight") : t("themeToDark");
  }

  function renderSocialLinks() {
    const wrap = $("#socialLinks");
    if (!wrap) return;
    wrap.innerHTML = `
      <a class="social-link" href="${esc(DATA.profile.links.github)}" target="_blank" rel="noopener" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
        <span>GitHub</span>
      </a>
      <a class="social-link" href="${esc(DATA.profile.links.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>
        <span>LinkedIn</span>
      </a>
      <button type="button" class="social-link" id="copyEmailBtn" aria-label="Copy Email">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
        <span id="copyEmailLabel">${esc(t("copyEmail"))}</span>
      </button>
    `;

    const btn = $("#copyEmailBtn");
    if (btn) {
      btn.addEventListener("click", async () => {
        const label = $("#copyEmailLabel");
        try {
          await navigator.clipboard.writeText(DATA.profile.email);
          btn.classList.add("is-copied");
          if (label) label.textContent = t("copiedEmail");
          setTimeout(() => {
            btn.classList.remove("is-copied");
            if (label) label.textContent = t("copyEmail");
          }, 1800);
        } catch (_) {
          window.location.href = `mailto:${DATA.profile.email}`;
        }
      });
    }
  }

  function renderAbout() {
    const wrap = $("#aboutBody");
    if (!wrap) return;
    wrap.innerHTML = DATA.about[state.lang].map((p) => `<p>${p}</p>`).join("");
  }

  function renderExperience() {
    const wrap = $("#experienceList");
    if (!wrap) return;
    wrap.innerHTML = DATA.experience
      .map(
        (item) => `
      <article class="entry">
        <div class="entry-date">${esc(pick(item.period))}</div>
        <div class="entry-body">
          <h3 class="entry-title">${esc(pick(item.role))} <span class="entry-org">· ${esc(pick(item.company))}</span></h3>
          <ul class="entry-bullets">
            ${item.bullets[state.lang].map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${item.tags.map((tg) => `<span class="tag">${esc(tg)}</span>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderProjects() {
    const wrap = $("#projectList");
    if (!wrap) return;
    wrap.innerHTML = DATA.projects
      .map((p, idx) => {
        const isOpen = Boolean(state.openProjects[idx]);
        const period = state.lang === "zh" ? p.period : p.periodEn;
        return `
      <article class="entry project-entry ${isOpen ? "is-open" : ""}" data-proj-idx="${idx}" tabindex="0" role="button" aria-expanded="${isOpen}">
        <div class="entry-date">${esc(period)}</div>
        <div class="entry-body">
          <div class="project-head">
            <h3 class="entry-title">${esc(pick(p.title))} <span class="entry-org">· ${esc(pick(p.org))}</span></h3>
            <span class="project-chevron" aria-hidden="true">▸</span>
          </div>
          <p class="entry-summary">${esc(pick(p.summary))}</p>
          <div class="project-detail">
            <div class="detail-block">
              <span class="detail-label">${esc(t("detailProblem"))}</span>
              <div>${esc(pick(p.problem))}</div>
            </div>
            <div class="detail-block">
              <span class="detail-label">${esc(t("detailTradeoff"))}</span>
              <div>${esc(pick(p.tradeoff))}</div>
            </div>
            <div class="detail-block">
              <span class="detail-label">${esc(t("detailOutcome"))}</span>
              <ul class="detail-list">
                ${p.outcomes[state.lang].map((o) => `<li>${esc(o)}</li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="tag-row">
            ${p.tags.map((tg) => `<span class="tag">${esc(tg)}</span>`).join("")}
          </div>
        </div>
      </article>`;
      })
      .join("");

    $$(".project-entry", wrap).forEach((el) => {
      const toggle = () => {
        const idx = Number(el.getAttribute("data-proj-idx"));
        state.openProjects[idx] = !state.openProjects[idx];
        renderProjects();
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  function renderCredentials() {
    $("#certList").innerHTML = DATA.certifications
      .map(
        (c) => `
      <div class="simple-row">
        <div class="simple-row-main">
          ${esc(c.name)}
          <span class="simple-row-sub">${esc(c.sub)}</span>
        </div>
        <span class="simple-row-meta">${esc(c.meta)}</span>
      </div>`
      )
      .join("");

    $("#eduList").innerHTML = DATA.education
      .map(
        (e) => `
      <div class="simple-row">
        <div class="simple-row-main">
          ${esc(pick(e.name))}
          <span class="simple-row-sub">${esc(pick(e.sub))}</span>
        </div>
        <span class="simple-row-meta">${esc(e.meta)}</span>
      </div>`
      )
      .join("");

    $("#stackList").innerHTML = DATA.techStack
      .map(
        (s) => `
      <div class="stack-line">
        <strong>${esc(pick(s.label))}</strong>${esc(s.items)}
      </div>`
      )
      .join("");
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    const langBtn = $("#langToggle");
    if (langBtn) langBtn.textContent = state.lang === "zh" ? "EN" : "繁中";

    $$("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    const colophon = $("#colophon");
    if (colophon) colophon.innerHTML = t("colophon");

    applyTheme(state.theme);
    renderSocialLinks();
    renderAbout();
    renderExperience();
    renderProjects();
    renderCredentials();
  }

  function initScrollSpy() {
    const sections = $$("main .section");
    const navItems = $$(".side-nav .nav-item");
    if (!sections.length || !navItems.length) return;

    const setActive = (id) => {
      navItems.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("data-section") === id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  $("#langToggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("cj_lang", state.lang);
    applyI18n();
  });

  $("#themeToggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  applyI18n();
  initScrollSpy();
})();
