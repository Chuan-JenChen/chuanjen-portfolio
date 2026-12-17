/**
 * Chuan-Jen Chen Portfolio — Interactive Runtime
 * Handles: i18n, Dark/Light Theme, Topology Inspector, Enterprise AI Governance Sandbox,
 * Project Filtering & Case Study Drawer, Spotlight Hover, Scroll Progress & Count-up KPIs.
 */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("cj_lang") || "zh",
    theme: localStorage.getItem("cj_theme") || "dark",
    activeNode: "onprem",
    activeFilter: "all",
    activePreset: "pii-conn",
    expandedRoles: { 0: true }
  };

  // --- Utilities ---
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key) => (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || key;
  const pick = (obj) => (typeof obj === "string" ? obj : (obj[state.lang] || obj.zh));
  const esc = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // --- Theme & Language ---
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cj_theme", theme);
    const btn = $("#themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "☀" : "☾";
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    const langBtn = $("#langToggle");
    if (langBtn) langBtn.textContent = state.lang === "zh" ? "EN" : "繁中";

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val.includes("<")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    renderTrustBadges();
    renderTopologyInspector(state.activeNode);
    renderKpis();
    renderFilters();
    renderProjects();
    renderSandboxPresets();
    renderExperience();
    renderCredentials();
    renderSocialLinks();
  }

  // --- Trust Badges ---
  function renderTrustBadges() {
    const wrap = $("#heroTrustBadges");
    if (!wrap) return;
    wrap.innerHTML = DATA.trustBadges.map((b) => `<span class="trust-chip">${esc(b)}</span>`).join("");
  }

  // --- Interactive Topology Inspector ---
  function renderTopologyInspector(nodeKey) {
    state.activeNode = nodeKey;
    $$(".topo-node").forEach((n) => {
      n.classList.toggle("is-active", n.getAttribute("data-node") === nodeKey);
    });
    const box = $("#topoInspector");
    const info = DATA.topologyNodes[nodeKey] && DATA.topologyNodes[nodeKey][state.lang];
    if (!box || !info) return;
    box.innerHTML = `
      <h4>${esc(info.title)}</h4>
      <p>${esc(info.desc)}</p>
      <div class="topo-tags">${info.tags.map((tag) => `<span>${esc(tag)}</span>`).join("")}</div>
    `;
  }

  function bindTopologyNodes() {
    $$(".topo-node").forEach((node) => {
      const key = node.getAttribute("data-node");
      node.addEventListener("click", () => renderTopologyInspector(key));
      node.addEventListener("mouseenter", () => renderTopologyInspector(key));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          renderTopologyInspector(key);
        }
      });
    });
  }

  // --- KPIs with Count-Up ---
  let kpiAnimated = false;
  function renderKpis() {
    const strip = $("#kpiStrip");
    if (!strip) return;
    strip.innerHTML = DATA.kpis
      .map(
        (k, idx) => `
      <div class="kpi-box">
        <div class="kpi-num" data-kpi-idx="${idx}">${kpiAnimated ? k.value + k.suffix : "0" + k.suffix}</div>
        <div class="kpi-label">${esc(k[state.lang])}</div>
      </div>`
      )
      .join("");
  }

  function animateKpis() {
    if (kpiAnimated) return;
    kpiAnimated = true;
    const duration = 900;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      DATA.kpis.forEach((k, idx) => {
        const el = $(`[data-kpi-idx="${idx}"]`);
        if (el) el.textContent = Math.round(k.value * eased) + k.suffix;
      });
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // --- Projects & Filters ---
  function renderFilters() {
    const bar = $("#projectFilters");
    if (!bar) return;
    bar.innerHTML = DATA.filters
      .map(
        (f) => `
      <button type="button" class="filter-chip ${state.activeFilter === f.id ? "is-active" : ""}" data-filter="${f.id}">
        ${esc(f[state.lang])}
      </button>`
      )
      .join("");

    $$(".filter-chip", bar).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.getAttribute("data-filter");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;
    const list =
      state.activeFilter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.categories.includes(state.activeFilter));

    grid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card spotlight-card" data-project-id="${p.id}" tabindex="0" role="button">
        <div class="project-top">
          <span class="project-org">${esc(pick(p.org))}</span>
          <span class="project-period">${esc(p.period)}</span>
        </div>
        <h3 class="project-title">${esc(pick(p.title))}</h3>
        <p class="project-summary">${esc(pick(p.summary))}</p>
        <div class="project-metrics">
          ${pick(p.metrics).map((m) => `<span class="metric-pill">${esc(m)}</span>`).join("")}
        </div>
        <div class="project-tags">
          ${p.tags.map((tg) => `<span class="tech-pill">${esc(tg)}</span>`).join("")}
        </div>
        <span class="project-cta">${esc(t("viewCase"))}</span>
      </article>`
      )
      .join("");

    $$(".project-card", grid).forEach((card) => {
      const id = card.getAttribute("data-project-id");
      card.addEventListener("click", () => openProjectModal(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(id);
        }
      });
    });
    bindSpotlightCards();
  }

  // --- Case Study Drawer Modal ---
  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;
    const d = p.deepDive[state.lang];
    const modal = $("#projectModal");
    $("#modalCategory").textContent = `${pick(p.org)} // ${p.period}`;
    $("#modalBody").innerHTML = `
      <h3 id="modalTitle">${esc(pick(p.title))}</h3>
      <div class="project-metrics" style="margin-top:12px;">
        ${pick(p.metrics).map((m) => `<span class="metric-pill">${esc(m)}</span>`).join("")}
      </div>

      <div class="modal-block">
        <h4>${state.lang === "zh" ? "01｜背景痛點與限制" : "01 | Context & Constraints"}</h4>
        <p style="margin:0;">${esc(d.problem)}</p>
      </div>

      <div class="modal-block">
        <h4>${state.lang === "zh" ? "02｜系統架構管線" : "02 | Architecture Flow"}</h4>
        <div class="modal-flow">
          ${d.flow.map((step, i) => `<span class="flow-node">${esc(step)}</span>${i < d.flow.length - 1 ? '<span class="flow-arrow">→</span>' : ""}`).join("")}
        </div>
      </div>

      <div class="modal-block">
        <h4>${state.lang === "zh" ? "03｜工程決策與架構取捨 (Trade-off)" : "03 | Key Engineering Trade-off"}</h4>
        <p style="margin:0;">${esc(d.tradeoff)}</p>
      </div>

      <div class="modal-block">
        <h4>${state.lang === "zh" ? "04｜可驗證交付成果" : "04 | Verified Outcomes"}</h4>
        <ul style="margin:0 0 0 18px;padding:0;">
          ${d.outcomes.map((o) => `<li style="margin-bottom:6px;">${esc(o)}</li>`).join("")}
        </ul>
      </div>
    `;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalCloseBtn").focus();
  }

  function closeProjectModal() {
    const modal = $("#projectModal");
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // --- Signature Interactive Feature: Enterprise AI Governance Engine Sandbox ---
  function sanitizePII(text) {
    let masked = text;
    const hits = [];
    // Mask private IPv4 (10.x.x.x / 192.168.x.x / 172.16-31.x.x)
    const ipRegex = /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/g;
    if (ipRegex.test(masked)) {
      hits.push("INTERNAL_IP");
      masked = masked.replace(ipRegex, "[內網IP遮罩]");
    }
    // Mask 6-8 digit employee IDs
    const empRegex = /(?:員編|工號|員工編號)?\s*(?:是|為|:|：)?\s*\b00\d{4,6}\b/g;
    if (empRegex.test(masked)) {
      hits.push("EMP_ID_HASHED");
      masked = masked.replace(empRegex, " [員編遮罩]");
    }
    // Mask email addresses
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
    if (emailRegex.test(masked)) {
      hits.push("EMAIL_MASKED");
      masked = masked.replace(emailRegex, "[Email遮罩]");
    }
    return { masked, hits };
  }

  function evaluateGovernanceEngine(rawQuery) {
    const query = (rawQuery || "").trim();
    const { masked, hits } = sanitizePII(query);
    const q = query.toLowerCase();

    // Case 4: Architecture trade-off question
    if (q.includes("向量") || q.includes("faiss") || q.includes("milvus") || q.includes("vector")) {
      return {
        masked,
        hits,
        status: "PASS",
        route: "ARCH_DECISION_RECORD // ADR-003",
        score: "Deterministic Match (1.00)",
        answer:
          state.lang === "zh"
            ? "針對精煉後的企業維運 OKF 知識庫，上線直接對接公司企業內部 API（Codex）或 Teams Copilot 時，盲目自建 FAISS / Milvus 只會增加外部套件弱點掃描風險與維運債。因此改採「L1 純 Python 硬規則擋關＋L2 Parent-Child BM25 混合檢索／精簡索引封裝」，達成檢索工具鏈零外部套件相依，並保留未來知識庫大幅擴張時的向量檢索升級接口。"
            : "For a curated operational OKF knowledge base integrated into enterprise internal LLM APIs (Codex) or Teams Copilot, self-hosting FAISS/Milvus adds dependency CVE risk and ops overhead without proportional recall gains. L1 deterministic Python guardrails + L2 Parent-Child BM25 keeps the governance toolkit zero-dependency while preserving a clean vector-indexing upgrade seam at larger scale.",
        buttons: state.lang === "zh" ? ["✅ 已解決", "🔄 測試其他情境", "📄 查看架構詳情"] : ["✅ Resolved", "🔄 Test Another", "📄 View Architecture"]
      };
    }

    // Out-of-scope guardrail 1: Password / account unlock -> IT Helpdesk (2-button reject)
    if (/(密碼|解鎖|被鎖|鎖住|password|unlock|印表機|outlook|輸入法)/.test(q)) {
      return {
        masked,
        hits,
        status: "REJECT",
        route: "OUT_OF_SCOPE_REJECT // IT_HELPDESK_GUARDRAIL",
        score: "Guardrail Rule Triggered (0 Hallucination)",
        answer:
          state.lang === "zh"
            ? "【非本業務範疇｜嚴守四不代查紅線】本系統不代查密碼、不執行帳號解鎖，亦不處理一般辦公 IT 設備異常。請直接聯繫企業 IT 資訊設備服務台協助重設密碼或解除鎖定（已自動隱藏轉接數據客服按鈕，避免無效派單）。"
            : "[Out-of-Scope Guardrail] This assistant never looks up passwords or unlocks accounts. Please contact Enterprise IT Service Desk directly. Human BI handoff button is intentionally hidden to prevent misrouted tickets.",
        buttons: state.lang === "zh" ? ["✅ 了解", "🔄 問其他問題"] : ["✅ Got it", "🔄 Ask Another"]
      };
    }

    // Out-of-scope guardrail 2: Admin / lunch / unrelated noise
    if (/(便當|菜單|請假|特休|餐廳|天氣|lunch|leave|vacation)/.test(q)) {
      return {
        masked,
        hits,
        status: "REJECT",
        route: "OUT_OF_SCOPE_REJECT // NON_DOMAIN_FILTER",
        score: "Zero Domain Tokens (< 0.35 threshold)",
        answer:
          state.lang === "zh"
            ? "【非本業務範疇】此提問屬於一般行政／生活雜務，不在資料分析平台（BI／ETL／虛擬桌面）客服支援範圍內。系統直接結案拒答，不產生猜測性回覆、不浪費人工客服資源。"
            : "[Out-of-Scope Guardrail] Administrative or non-technical queries fall outside data platform support. Rejected deterministically with zero hallucination and zero wasted human handoff.",
        buttons: state.lang === "zh" ? ["✅ 了解", "🔄 問其他問題"] : ["✅ Got it", "🔄 Ask Another"]
      };
    }

    // Default / Domain Hit: BI connection / metadata / troubleshooting
    return {
      masked,
      hits,
      status: "PASS",
      route: "OKF-CARD // 多路線中繼資料連線排查卡",
      score: "Parent-Child BM25 + Lexical Coverage = 0.89",
      answer:
        state.lang === "zh"
          ? "命中 OKF 正式卡【無法連接至中繼資料伺服器】4 路線排查：① 先確認置頂公告是否系統維護（若無請登出重登稍候再試）；② 確認近期是否調職／復職需重申帳號權限；③ 若剛變更網域密碼，請同步更新客戶端設定檔；④ 若密碼忘記或遭鎖定請洽 IT 服務台。已自動附上對應官方操作手冊 PDF，若仍異常請附完整紅字 Log 截圖轉真人。"
          : "Matched Verified OKF Card [Metadata Server Connection Failure] 4-Path Diagnostics: (1) Check maintenance banner & retry login; (2) Verify account re-application after department transfer; (3) Refresh local profile after recent domain password change; (4) Route lockouts to IT Helpdesk. Attached official SOP PDF; escalate with full red-text error screenshot if unresolved.",
      buttons: state.lang === "zh" ? ["✅ 已解決", "🔄 還有其他問題", "🙋 沒解決，轉真人客服"] : ["✅ Resolved", "🔄 Ask Another", "🙋 Escalate to Human"]
    };
  }

  function runSandboxSimulation(queryText) {
    const steps = $$(".pipe-step");
    steps.forEach((s) => s.classList.remove("is-lit", "is-blocked"));
    const res = evaluateGovernanceEngine(queryText);

    // Stagger visual pipeline lighting
    steps.forEach((stepEl, idx) => {
      setTimeout(() => {
        if (idx === 1 && res.status === "REJECT") {
          stepEl.classList.add("is-blocked");
        } else {
          stepEl.classList.add("is-lit");
        }
      }, idx * 110);
    });

    const highlightedMasked = esc(res.masked).replace(/\[(內網IP遮罩|員編遮罩|Email遮罩)\]/g, '<span class="mask-token">[$1]</span>');
    const badgeHtml =
      res.status === "PASS"
        ? `<span class="status-badge-pass">PASS · CI GATE VERIFIED</span>`
        : `<span class="status-badge-reject">GUARDRAIL REJECT · 0 HALLUCINATION</span>`;

    $("#sandboxConsole").innerHTML = `
      <div class="console-row">
        <div class="console-key">STEP 01 // SANITIZED_QUERY (${res.hits.length ? res.hits.join(", ") : "CLEAN_INPUT"})</div>
        <div>${highlightedMasked || "<em>(empty)</em>"}</div>
      </div>
      <div class="console-row">
        <div class="console-key">STEP 02-03 // ROUTER_DECISION &amp; SCORE</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          ${badgeHtml}
          <span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:#94a3b8;">${esc(res.route)} · ${esc(res.score)}</span>
        </div>
      </div>
      <div class="console-row">
        <div class="console-key">STEP 04 // DETERMINISTIC_RESPONSE (STRICT LOG: NO RAW TEXT SAVED)</div>
        <div>${esc(res.answer)}</div>
        <div class="console-actions">
          ${res.buttons.map((b) => `<span class="console-btn">${esc(b)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function renderSandboxPresets() {
    const wrap = $("#sandboxPresets");
    if (!wrap) return;
    wrap.innerHTML = DATA.sandboxPresets
      .map(
        (p) => `
      <button type="button" class="preset-btn ${state.activePreset === p.id ? "is-active" : ""}" data-preset="${p.id}">
        <small>${esc(pick(p.label))}</small>
        <span>${esc(p.query)}</span>
      </button>`
      )
      .join("");

    $$(".preset-btn", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-preset");
        const preset = DATA.sandboxPresets.find((x) => x.id === id);
        if (!preset) return;
        state.activePreset = id;
        $("#sandboxInput").value = preset.query;
        renderSandboxPresets();
        runSandboxSimulation(preset.query);
      });
    });
  }

  // --- Experience Timeline ---
  function renderExperience() {
    const wrap = $("#experienceTimeline");
    if (!wrap) return;
    wrap.innerHTML = DATA.experience
      .map((item, idx) => {
        const isOpen = Boolean(state.expandedRoles[idx]);
        return `
        <article class="timeline-item spotlight-card">
          <div class="timeline-head">
            <div>
              <h3 class="timeline-company">${esc(pick(item.company))}</h3>
              <div class="timeline-role">${esc(pick(item.role))}</div>
            </div>
            <span class="timeline-period">${esc(item.period)}</span>
          </div>
          <p class="timeline-summary">${esc(pick(item.summary))}</p>
          ${
            isOpen
              ? `<ul class="timeline-bullets">${pick(item.bullets).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
              : ""
          }
          <button type="button" class="timeline-toggle" data-role-idx="${idx}">
            ${esc(isOpen ? t("collapseRole") : t("expandRole"))}
          </button>
        </article>`;
      })
      .join("");

    $$(".timeline-toggle", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-role-idx"));
        state.expandedRoles[idx] = !state.expandedRoles[idx];
        renderExperience();
      });
    });
    bindSpotlightCards();
  }

  // --- Credentials & Tech Stack ---
  function renderCredentials() {
    $("#certList").innerHTML = DATA.certifications
      .map(
        (c) => `
      <div class="cert-item">
        <div>
          <strong>${esc(c.name)}</strong>
          <small>${esc(c.issuer)}</small>
        </div>
        <span class="cert-badge">${esc(c.badge)}</span>
      </div>`
      )
      .join("");

    $("#eduList").innerHTML = DATA.education
      .map(
        (e) => `
      <div class="edu-item">
        <div>
          <strong>${esc(pick(e.school))}</strong>
          <small>${esc(pick(e.degree))}</small>
        </div>
        <span class="cert-badge">${esc(e.period)}</span>
      </div>`
      )
      .join("");

    $("#stackGroups").innerHTML = DATA.techStack
      .map(
        (g) => `
      <div class="stack-group">
        <h4>// ${esc(pick(g.group))}</h4>
        <div class="stack-pills">${g.items.map((it) => `<span>${esc(it)}</span>`).join("")}</div>
      </div>`
      )
      .join("");
  }

  function renderSocialLinks() {
    const links = DATA.profile.links;
    $("#emailLink").href = `mailto:${DATA.profile.email}`;
    $("#emailLink").textContent = DATA.profile.email;
    $("#socialLinks").innerHTML = `
      <a href="${esc(links.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a href="${esc(links.github)}" target="_blank" rel="noopener">GitHub ↗</a>
      <a href="${esc(links.resume104)}" target="_blank" rel="noopener">104 Profile ↗</a>
      <a href="mailto:${esc(DATA.profile.email)}">Email ↗</a>
    `;
  }

  // --- Spotlight Hover Tracking ---
  function bindSpotlightCards() {
    $$(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // --- Scroll Progress & Reveal Observer ---
  function initObservers() {
    const progress = $("#scrollProgress");
    window.addEventListener(
      "scroll",
      () => {
        const doc = document.documentElement;
        const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight || 1)) * 100;
        if (progress) progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      },
      { passive: true }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "kpiStrip" || entry.target.contains($("#kpiStrip"))) {
              animateKpis();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    $$(".reveal").forEach((el) => observer.observe(el));
    const kpi = $("#kpiStrip");
    if (kpi) observer.observe(kpi);
  }

  // --- Global Event Listeners ---
  function bindEvents() {
    $("#themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    $("#langToggle").addEventListener("click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      localStorage.setItem("cj_lang", state.lang);
      applyI18n();
      runSandboxSimulation($("#sandboxInput").value || DATA.sandboxPresets[0].query);
    });

    $("#mobileMenuBtn").addEventListener("click", () => {
      const nav = $("#navLinks");
      const open = nav.classList.toggle("is-open");
      $("#mobileMenuBtn").setAttribute("aria-expanded", String(open));
    });

    $$("#navLinks a").forEach((link) => {
      link.addEventListener("click", () => $("#navLinks").classList.remove("is-open"));
    });

    $("#sandboxForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.activePreset = "";
      renderSandboxPresets();
      runSandboxSimulation($("#sandboxInput").value);
    });

    $("#copyEmailBtn").addEventListener("click", async () => {
      const btn = $("#copyEmailBtn");
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
        btn.textContent = t("copiedEmail");
        setTimeout(() => {
          btn.textContent = t("copyEmail");
        }, 2000);
      } catch (_) {
        window.location.href = `mailto:${DATA.profile.email}`;
      }
    });

    $("#modalCloseBtn").addEventListener("click", closeProjectModal);
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#projectModal").hidden) closeProjectModal();
    });
  }

  // --- Boot ---
  applyTheme(state.theme);
  bindTopologyNodes();
  applyI18n();
  bindEvents();
  bindSpotlightCards();
  initObservers();

  // Initialize sandbox with Case 1 so recruiters immediately see PII masking + BM25 in action
  const initialQuery = DATA.sandboxPresets[0].query;
  $("#sandboxInput").value = initialQuery;
  runSandboxSimulation(initialQuery);
  setTimeout(animateKpis, 350);
})();
