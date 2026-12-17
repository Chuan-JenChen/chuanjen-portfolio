/**
 * ============================================================================
 * 陳傳仁（Chuan-Jen Chen）個人履歷網站核心資料檔 v3.2（繁中 / EN 雙語）
 * 日常維護只需修改這 1 個檔案即可更新全站內容與連結！
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // 【一鍵更換區】日後取得或更換網址，直接改這裡即可
  profile: {
    email: "chwanrenchen@gmail.com",
    links: {
      linkedin: "https://www.linkedin.com/in/jj20061210/",
      github: "https://github.com/Chuan-JenChen",
      resume104: "https://www.104.com.tw/" // ← 選填：你的 104 公開履歷頁
    }
  },

  i18n: {
    zh: {
      brandName: "陳傳仁",
      navProjects: "旗艦專案",
      navSandbox: "AI 引擎沙盒",
      navExperience: "工作經歷",
      navCredentials: "認證與技術",
      navContact: "聯絡我",
      navResume: "ATS 履歷 PDF",
      heroBadge: "國泰人壽 AI & 資料工程師｜北科大 AI 與資安碩士進修中",
      heroTitle: '打通<span class="text-gradient">地端資安</span>、<span class="text-gradient-alt">雙雲大數據</span><br />與企業級 AI 落地最後一哩路',
      heroLead: '我是<strong>陳傳仁（Chuan-Jen Chen）</strong>，從商業端帶 5–8 人團隊起家，一路深入高合規資料工程與 AI 系統建置；持有 <strong>GCP PCA × Azure DP-203 × PMP®</strong> 認證，專注金融與大型政府場景之雲地資料平台與企業 AI／RAG 知識治理。',
      heroCtaSandbox: "實測 AI 治理引擎沙盒 →",
      heroCtaProjects: "檢視 4 大架構案例",
      projectsTitle: "4 大代表架構案例",
      projectsDesc: "深度勝過數量——點擊任一卡片檢視完整系統流程、工程取捨（Trade-offs）與核心成果。",
      sandboxTitle: "企業 AI 客服 RAG 治理引擎（脫敏互動沙盒）",
      sandboxDesc: "模擬金融合規 AI 知識庫治理核心機制：自動 PII 個資遮罩 → 非本業務紅線擋關 → Parent-Child OKF 檢索 → 對接企業內部 API／Teams Copilot 輸出與 CI 稽核（均為公開脫敏測試情境）。",
      sandboxHint: "純前端即時推演，不會上傳任何輸入文字",
      sandboxRun: "執行管線推演 ▶",
      pipe1: "PII 脫敏遮罩",
      pipe2: "業務紅線擋關",
      pipe3: "OKF 混合檢索",
      pipe4: "合規輸出＆稽核",
      expTitle: "工作經歷與演進軌跡",
      expDesc: "從商業數據變現、大型政府雲地平台，一路深入高合規金融資料平台與企業 AI／RAG 架構。",
      credTitle: "雙雲認證、學歷與技術矩陣",
      credDesc: "GCP + Azure 雙雲背書，結合 PMP®／CSM® 專案交付力與北科大 AI／資安研究所深造。",
      certHeading: "國際技術與管理證照",
      eduHeading: "學歷背景與課餘研究",
      stackHeading: "核心技術架構堆疊",
      contactTitle: "正在尋找能讓 AI 與大數據安全落地的戰力？",
      contactDesc: "歡迎交流高合規資料平台、企業 AI／RAG 應用，或資深 AI／資料工程相關機會。",
      copyEmail: "複製 Email",
      copiedEmail: "已複製 Email ✓",
      downloadResume: "下載單欄 ATS 履歷 PDF",
      viewCase: "展開架構與取捨詳情 →",
      expandRole: "展開完整實績 ▾",
      collapseRole: "收合細節 ▴"
    },
    en: {
      brandName: "Chuan-Jen Chen",
      navProjects: "Case Studies",
      navSandbox: "AI Sandbox",
      navExperience: "Experience",
      navCredentials: "Credentials",
      navContact: "Contact",
      navResume: "ATS Resume PDF",
      heroBadge: "AI & Data Engineer @ Cathay Life | M.S. Candidate in AI & InfoSec (NTUT)",
      heroTitle: 'Bridging <span class="text-gradient">On-Prem Security</span>, <span class="text-gradient-alt">Dual-Cloud Data</span><br />&amp; Production AI Systems',
      heroLead: 'I am <strong>Chuan-Jen Chen</strong>—starting from leading 5–8 person commercial teams and advancing into high-compliance data &amp; AI engineering. Certified in <strong>GCP PCA, Azure DP-203 &amp; PMP®</strong>, I build hybrid Python data platforms and enterprise RAG knowledge governance.',
      heroCtaSandbox: "Try Live AI Governance Sandbox →",
      heroCtaProjects: "Explore 4 Flagship Architectures",
      projectsTitle: "4 Flagship Architecture Case Studies",
      projectsDesc: "Depth over volume—click any case study to inspect system flow, engineering trade-offs, and verified outcomes.",
      sandboxTitle: "Enterprise AI Support RAG Governance Engine (De-identified Sandbox)",
      sandboxDesc: "Interactive simulation of a financial AI knowledge governance layer: Automated PII Redaction → Guardrail Routing → Deterministic + Parent-Child OKF Retrieval → CI Audit Output for upstream API / Teams Copilot integration.",
      sandboxHint: "Runs 100% locally in your browser",
      sandboxRun: "Run Pipeline ▶",
      pipe1: "PII Redaction",
      pipe2: "Guardrail Gate",
      pipe3: "OKF Retrieval",
      pipe4: "Audit Output",
      expTitle: "Career Trajectory",
      expDesc: "From data-driven business leadership to large-scale government platforms and high-compliance financial data & AI engineering.",
      credTitle: "Certifications, Education & Tech Matrix",
      credDesc: "Dual-cloud engineering credentials paired with PMP® delivery rigor and graduate AI & InfoSec research.",
      certHeading: "Certifications",
      eduHeading: "Education & Side Project",
      stackHeading: "Core Technology Stack",
      contactTitle: "Looking for an engineer who ships secure AI & data systems?",
      contactDesc: "Happy to connect on Senior AI, LLM/RAG, and Data Engineering opportunities or architecture discussions.",
      copyEmail: "Copy Email",
      copiedEmail: "Email Copied ✓",
      downloadResume: "Print / Save ATS Resume PDF",
      viewCase: "Inspect Architecture & Trade-offs →",
      expandRole: "Show Full Impact ▾",
      collapseRole: "Collapse ▴"
    }
  },

  trustBadges: [
    "GCP Professional Cloud Architect",
    "Azure Data Engineer (DP-203)",
    "PMP® & CSM®",
    "NTUT M.S. AI & InfoSec"
  ],

  kpis: [
    { value: 13, suffix: "+", zh: "年跨域數據與專案管理經驗", en: "Years Cross-Domain Experience" },
    { value: 365, suffix: "K+", zh: "政府教育平台服務學生規模", en: "Students Served on Data Platform" },
    { value: 338, suffix: "", zh: "地端高資安平台涵蓋學校數", en: "Schools on On-Prem Data Platform" },
    { value: 8, suffix: "", zh: "GCP / Azure / PMP / CSM 國際證照", en: "Cloud, AI & PM Certifications" }
  ],

  topologyNodes: {
    onprem: {
      zh: {
        title: "Layer 01｜高資安地端資料平台（On-Premise Engineering）",
        desc: "建置與維運金融地端 Linux Python Server（Control-M / DataStage / Teradata / DB2）與政府 338 校地端數據平台（NiFi / Airflow / PySpark / PostgreSQL），兼顧多重加密與穩定排程。",
        tags: ["Linux Python Server", "DataStage / Teradata / DB2", "NiFi / Airflow", "PySpark", "MFT / SFTP"]
      },
      en: {
        title: "Layer 01 | High-Security On-Premise Engineering",
        desc: "Build and operate a financial Linux Python Server (Control-M, DataStage, Teradata, DB2) and a 338-school on-premise platform (NiFi, Airflow, PySpark, PostgreSQL) with custom multi-layer encryption.",
        tags: ["Linux Python Server", "DataStage / Teradata / DB2", "NiFi / Airflow", "PySpark", "MFT / SFTP"]
      }
    },
    cloud: {
      zh: {
        title: "Layer 02｜Azure × GCP 雙雲與雲地混合管線",
        desc: "持有 GCP PCA 與 Azure DP-203 認證，串接 Azure / GCP 雲端節點與地端資料倉儲，並實戰 Azure Data Factory、Synapse Analytics、ADLS 與分散式 PySpark 特徵工程。",
        tags: ["Azure ADF / Synapse", "GCP PCA", "Hybrid Cloud", "Bitbucket", "PySpark"]
      },
      en: {
        title: "Layer 02 | Dual-Cloud & Hybrid Pipelines (Azure × GCP)",
        desc: "Certified in GCP PCA & Azure DP-203. Integrated Azure/GCP nodes with on-prem warehouses and built scalable analytics on Azure Data Factory, Synapse Analytics, ADLS, and PySpark.",
        tags: ["Azure ADF / Synapse", "GCP PCA", "Hybrid Cloud", "Bitbucket", "PySpark"]
      }
    },
    ai: {
      zh: {
        title: "Layer 03｜企業 AI / RAG 知識庫與 Agent 系統",
        desc: "在 Teams + AI + RAG 客服架構中專責核心 RAG 知識庫、OKF 卡片與 Parent-Child 檢索封裝，對接企業內部 API／Teams Copilot；另具備 MCP + RAG 查數與 n8n AI Agent 落地經驗。",
        tags: ["Enterprise RAG", "OKF Standard", "Parent-Child BM25", "MCP + Agent", "Teams Copilot Ready"]
      },
      en: {
        title: "Layer 03 | Enterprise AI, RAG Knowledge & Agents",
        desc: "Owned the core RAG knowledge base, OKF cards, and Parent-Child retrieval packaged for enterprise internal APIs / Teams Copilot, plus MCP + RAG conversational BI and n8n AI Agent workflows.",
        tags: ["Enterprise RAG", "OKF Standard", "Parent-Child BM25", "MCP + Agent", "Teams Copilot Ready"]
      }
    },
    governance: {
      zh: {
        title: "Guardrail｜金融合規脫敏、防幻覺與血緣稽核",
        desc: "純 Python 清洗與脫敏管線自動過濾近半數雜訊與資安敏感資料，落實內網 IP 遮罩與單向雜湊；結合地址座標模糊化、Teradata 下游血緣權限稽核與非本業務拒答紅線。",
        tags: ["PII Redaction", "One-Way Hash", "Geo-Fuzzing", "Teradata Lineage", "Anti-Hallucination"]
      },
      en: {
        title: "Guardrail | Financial PII Redaction & Lineage Audit",
        desc: "Zero-dependency Python sanitization filters nearly half of noisy or sensitive logs with PII masking and one-way hashing, alongside geospatial address fuzzing, Teradata lineage audits, and strict out-of-scope rejection.",
        tags: ["PII Redaction", "One-Way Hash", "Geo-Fuzzing", "Teradata Lineage", "Anti-Hallucination"]
      }
    },
    delivery: {
      zh: {
        title: "Delivery｜自動化盲測 CI、API 監控與模型產品化",
        desc: "建置雙軌盲測與發版前自動化 CI 體檢管線、維護資料治理平台 Web API 定期自動化檢測，並以 FastAPI 部署機器學習推薦模型串接決策儀表板。",
        tags: ["Dual-Track Eval", "Automated CI Gate", "Web API Monitor", "FastAPI", "PMP Delivery"]
      },
      en: {
        title: "Delivery | Automated Eval CI, Monitoring & API Serving",
        desc: "Built dual-track blind evaluation with automated pre-release CI checks, maintained periodic Web API health checks for data governance platforms, and served ML models via FastAPI.",
        tags: ["Dual-Track Eval", "Automated CI Gate", "Web API Monitor", "FastAPI", "PMP Delivery"]
      }
    }
  },

  filters: [
    { id: "all", zh: "全部案例 (4)", en: "All (4)" },
    { id: "ai", zh: "AI / LLM / RAG", en: "AI / LLM / RAG" },
    { id: "data", zh: "資料工程 & ETL", en: "Data & ETL" },
    { id: "cloud", zh: "雲端 & 資安合規", en: "Cloud & Security" }
  ],

  projects: [
    {
      id: "enterprise-ai-rag",
      categories: ["ai", "cloud"],
      org: { zh: "國泰人壽｜企業 AI 客服 RAG", en: "Cathay Life | Enterprise AI RAG" },
      period: "2025/10 – Present",
      title: {
        zh: "企業 AI 智能客服 — RAG 知識庫與資料治理層",
        en: "Enterprise AI Support — RAG Knowledge Base & Governance Layer"
      },
      summary: {
        zh: "在 Teams + AI + RAG 客服架構中專責核心 RAG 知識庫建置、歷史工單清洗脫敏與檢索評測層；自動過濾近半數雜訊與敏感資料，封裝為標準知識包供上游企業內部 API／Teams Copilot 整合對接。",
        en: "Owned the core RAG knowledge base, sanitization pipeline, and retrieval evaluation layer inside a Teams + AI + RAG workflow—filtering nearly half of noisy or sensitive logs and packaging audit-ready assets for upstream platform integration."
      },
      metrics: {
        zh: ["自動過濾近半數雜訊與敏感資料", "零第三方套件相依工具鏈", "OKF 卡片＋Parent-Child 檢索", "雙軌盲測＋自動化 CI 把關"],
        en: ["~50% Noise & Risk Auto-Filtered", "Zero External Toolkit Deps", "OKF Cards + Parent-Child Search", "Dual-Track Eval + CI Gate"]
      },
      tags: ["Python", "RAG", "OKF", "Parent-Child BM25", "PII Redaction", "Eval CI"],
      deepDive: {
        zh: {
          problem: "金融內部高頻系統維運諮詢累積大量非結構化歷史工單，內容夾雜內網 IP、識別資訊、斷裂對話與缺圖空殼；若直接餵入上游 AI 平台，不僅檢索雜訊高，更有嚴重的合規外洩與幻覺風險。",
          flow: ["歷史工單原始紀錄", "純 Python 清洗＋PII 遮罩與雜湊", "標準化 OKF 維運知識卡", "防幻覺拒答＋Parent-Child 檢索", "雙軌盲測＋CI 體檢封裝對接"],
          tradeoff: "【關鍵架構取捨：為何輕量精煉知識庫不盲目上向量資料庫？】針對精煉後的企業維運知識卡集合，部署獨立向量資料庫反而引入額外套件弱點掃描與維運成本。採「L1 純 Python 硬規則擋關＋L2 Parent-Child BM25 混合檢索／精簡索引封裝」，達成工具鏈零第三方套件相依，同時無縫對接上游企業內部 API（Codex）或 Teams Copilot。",
          outcomes: [
            "以純 Python 規則引擎自動化清洗跨年度歷史工單與增量去重，落實內網 IP 遮罩與識別資訊單向雜湊。",
            "自動過濾近半數無效對話、缺圖空殼與資安敏感案例，防止髒資料與機密污染 RAG 知識庫。",
            "建立標準化 OKF 維運知識卡、非本業務防幻覺拒答規則與 Parent-Child 檢索機制，顯著提升精準度。",
            "導入雙軌盲測集（政策紅線＋真實口語）與打包前自動化 CI 體檢腳本，封裝為標準知識包對接上游 Teams + AI 平台。"
          ]
        },
        en: {
          problem: "Internal BI/platform support logs contained internal IPs, identifiers, fragmented threads, and missing-image tickets—creating severe retrieval noise, compliance exposure, and hallucination risks if fed raw into upstream AI platforms.",
          flow: ["Raw Support Logs", "Python Sanitizer + PII Masking", "Standardized OKF Cards", "Guardrails + Parent-Child Search", "Dual-Track Eval + CI Packaging"],
          tradeoff: "[Key Trade-off: Why Skip a Heavy Vector DB?] For a curated operational knowledge base, deploying standalone vector infrastructure adds CVE scanning and ops overhead without proportional recall gains. Combining L1 deterministic Python guardrails with L2 Parent-Child BM25 keeps the governance toolkit zero-dependency while integrating cleanly with enterprise LLM APIs (Codex) and Teams Copilot.",
          outcomes: [
            "Built a zero-dependency Python sanitization and incremental deduplication pipeline with automated PII masking and one-way hashing.",
            "Filtered nearly half of noisy, incomplete, or security-sensitive logs before knowledge curation.",
            "Structured standardized OKF operational cards with strict out-of-scope anti-hallucination guardrails and Parent-Child retrieval.",
            "Enforced release quality via dual-track blind evaluation and automated pre-packaging CI checks for upstream Teams + AI integration."
          ]
        }
      }
    },
    {
      id: "hybrid-python-platform",
      categories: ["data", "cloud"],
      org: { zh: "國泰人壽｜企業資料平台與維運", en: "Cathay Life | Hybrid Data Platform" },
      period: "2025/10 – Present",
      title: {
        zh: "企業 Python Server 建置維運與雲地混合資料管線",
        en: "Enterprise Python Server Engineering & Hybrid Cloud-to-On-Prem Pipelines"
      },
      summary: {
        zh: "建置並維運地端 Linux Python Server 串接 Azure / GCP 節點，整合 Bitbucket、Control-M 與 MFT / SFTP 交付資料至 DataStage、Teradata 與 DB2，並涵蓋 Appier API 串接、個資去識別與血緣監控。",
        en: "Build and operate an on-prem Linux Python Server integrated with Azure and GCP nodes via Bitbucket, Control-M, and MFT/SFTP—delivering compliance and market feeds into DataStage, Teradata, and DB2 alongside API integrations and lineage audits."
      },
      metrics: {
        zh: ["雲地混合 Python Server 建置維運", "Azure / GCP → Teradata / DB2", "Appier API 加密介接 SAS", "血緣稽核＋Web API 自動監控"],
        en: ["Hybrid Python Server Build & Ops", "Azure / GCP → Teradata / DB2", "Encrypted Appier → SAS", "Lineage Audit + API Monitoring"]
      },
      tags: ["Python", "Linux", "Azure / GCP", "Control-M", "DataStage", "Teradata", "DB2", "Bitbucket"],
      deepDive: {
        zh: {
          problem: "金融行銷、合規與探勘模型需每日跨雲地安全網段穩定交付外部商情、合規與第三方標籤資料至核心倉儲，同時面臨嚴格個資去識別規範、外部髒資料異常與下游資料血緣稽核挑戰。",
          flow: ["外部資料源 & Appier API", "Azure / GCP 節點與地端 Python Server", "Bitbucket + Control-M + MFT / SFTP", "個資雜湊與座標模糊化", "DataStage / Teradata / DB2 / SAS"],
          tradeoff: "【關鍵取捨】在高度隔離的金融生產環境中，優先確保可稽核性與批次韌性：以標準化 Control-M 排程、Shell Script 與 MFT / SFTP 銜接雲地傳輸，搭配自動化異常日誌排障、Teradata 血緣盤點與定期 Web API 健康檢測，降低跨網段維運盲區。",
          outcomes: [
            "建置並維運地端 Linux Python Server 串接 Azure / GCP 節點，穩定交付金融合規、商情與基金資料至 DataStage、Teradata 與 DB2。",
            "建置與維運 Appier AIXON 批次 API（識別雜湊、分批上傳與清洗後介接 SAS 模型）及地址座標模糊化去識別通道。",
            "排查並修復外部異常回應與髒資料造成的生產批次中斷，強化管線容錯與告警機制。",
            "追蹤 Teradata 下游資料血緣與權限稽核，並維護資料治理平台之 Web API 定期自動化檢測。"
          ]
        },
        en: {
          problem: "Regulated financial analytics and compliance workflows required daily cloud-to-on-prem delivery of external intelligence and partner tags under strict PII masking rules, malformed upstream feeds, and enterprise access audit mandates.",
          flow: ["External Feeds & Appier API", "Azure / GCP Nodes & Linux Python Server", "Bitbucket + Control-M + MFT / SFTP", "Hashing & Geo-Fuzzing", "DataStage / Teradata / DB2 / SAS"],
          tradeoff: "[Key Trade-off] Prioritized auditability and batch resilience across isolated financial network zones by standardizing Control-M orchestration, MFT/SFTP transfers, Teradata view lineage checks, and automated synthetic Web API health monitoring.",
          outcomes: [
            "Build and operate an on-prem Linux Python Server integrated with Azure and GCP nodes delivering feeds into DataStage, Teradata, and DB2.",
            "Built and maintain Appier AIXON batch APIs (hashed identifiers, chunked uploads, cleansed handoff to SAS) and geospatial address-fuzzing pipelines.",
            "Resolved production batch failures triggered by malformed upstream responses and dirty records.",
            "Implemented Teradata downstream view lineage and access audits alongside automated periodic Web API health checks."
          ]
        }
      }
    },
    {
      id: "ntpc-edu-platform",
      categories: ["ai", "data"],
      org: { zh: "神通資訊｜大型政府地端數據＋AI", en: "MiTAC | Municipal Education Data + AI" },
      period: "2022/11 – 2025/10",
      title: {
        zh: "新北市教育資料平台 — 地端高資安 ETL、推薦系統與 MCP/RAG Agent",
        en: "New Taipei City Education Data Platform — ETL, ML RecSys & MCP/RAG Agent"
      },
      summary: {
        zh: "涵蓋 338 所學校、36.5 萬名學生數據規模。從零建置 NiFi / Airflow / PySpark / PostgreSQL 與多重加密架構，部署 FastAPI 圖書推薦系統，並導入 MCP＋RAG 對話式查數。",
        en: "Serving 338 schools and 365,000+ students. Architected on-premise NiFi / Airflow / PySpark / PostgreSQL ETL with multi-layer encryption, deployed a FastAPI book recommender, and designed an MCP + RAG conversational query engine."
      },
      metrics: {
        zh: ["338 所學校・36.5 萬學生", "多重加密守護敏感個資", "FastAPI 推薦系統上線", "MCP＋RAG 以對話取代點擊"],
        en: ["338 Schools · 365K+ Students", "Multi-Layer PII Encryption", "Production FastAPI RecSys", "MCP + RAG Conversational BI"]
      },
      tags: ["Apache NiFi", "Airflow", "PySpark", "PostgreSQL", "FastAPI", "MCP", "RAG", "Agent"],
      deepDive: {
        zh: {
          problem: "全市各校校務行政、數位素養與學習平台資料分散成孤島，且涉及數十萬未成年學生高度敏感個資；業務人員查數仰賴層層報表點擊，無法即時取得底層洞察。",
          flow: ["多源異質教育系統", "NiFi + Airflow + PySpark ETL", "多重加密 PostgreSQL 倉儲", "FastAPI 推薦模型＆儀表板", "MCP + RAG + Agent 對話查詢"],
          tradeoff: "【關鍵取捨】在純地端封閉環境中，將 ETL 串流排程（NiFi + Airflow）與模型推論服務（FastAPI）解耦，並於資料層強制多重加密，讓後續新增推薦模型與 MCP/RAG 查詢介面皆不影響底層安全邊界。",
          outcomes: [
            "獨立規劃並交付多源自動化 ETL 管線與多重加密機制，穩定支撐 338 校、36.5 萬名學生資料治理。",
            "端到端完成機器學習圖書推薦系統開發與 FastAPI 服務部署，成功串接前端儀表板轉化決策價值。",
            "主動設計結合 MCP、RAG 與 AI Agent 之自然語言查數架構，實現「以對話取代點擊」下載原始資料。"
          ]
        },
        en: {
          problem: "Data across 338 schools (administration, digital literacy, learning platforms) was siloed with strict student privacy mandates, while non-technical staff struggled to extract raw data behind static dashboards.",
          flow: ["Multi-Source School Systems", "NiFi + Airflow + PySpark ETL", "Multi-Encrypted PostgreSQL", "FastAPI RecSys & Dashboards", "MCP + RAG + Agent NL Query"],
          tradeoff: "[Key Trade-off] Decoupled ingestion/orchestration (NiFi + Airflow) from ML inference (FastAPI) over an encrypted PostgreSQL core so recommender models and MCP/RAG agents could iterate without touching security boundaries.",
          outcomes: [
            "Built end-to-end automated ETL and multi-layer encryption serving 338 schools and 365,000+ students.",
            "Productized a book recommendation ML model via FastAPI integrated directly into executive education dashboards.",
            "Architected an MCP + RAG + AI Agent interface enabling natural-language queries and instant underlying dataset downloads."
          ]
        }
      }
    },
    {
      id: "moe-azure-cloud",
      categories: ["data", "cloud", "ai"],
      org: { zh: "神通資訊｜Microsoft Azure 雲端", en: "MiTAC | Ministry of Education Cloud" },
      period: "2023/06 – 2025/10",
      title: {
        zh: "教育部大數據雲端平台與 n8n AI Agent 自動化營運",
        en: "Ministry of Education Azure Big Data Platform & AI Agent Automation"
      },
      summary: {
        zh: "運用 Microsoft Azure 原生數據服務（ADF / Synapse / Data Lake）與 PySpark 建置高彈性分散式分析平台，並導入 n8n＋LLM Agent 自動化內容與數據營運流程。",
        en: "Built a scalable cloud analytics platform using Azure Data Factory, Synapse Analytics, Data Lake, and PySpark, paired with n8n + LLM Agent workflows to automate operational publishing."
      },
      metrics: {
        zh: ["Azure 原生雲端大數據", "PySpark 分散式特徵工程", "n8n + AI Agent 自動化營運", "高彈性雲端擴展架構"],
        en: ["Azure-Native Data Lake", "PySpark Feature Engineering", "n8n + AI Agent Automation", "Elastic Cloud Scaling"]
      },
      tags: ["Azure ADF", "Synapse Analytics", "Data Lake", "PySpark", "n8n", "AI Agent"],
      deepDive: {
        zh: {
          problem: "部會級跨縣市教育大數據具有高併發彙整與彈性擴充需求，同時數據營運團隊耗費大量重複人力於圖文產出與對外發佈。",
          flow: ["跨來源教育數據", "Azure Data Factory 管線", "Data Lake + Synapse / PySpark", "特徵工程與分析報表", "n8n + AI Agent 自動化發佈"],
          tradeoff: "【關鍵取捨】資料底層採用 Azure 原生無伺服器與分散式運算（ADF + Synapse + PySpark）壓低基礎設施維運負擔；上層營運自動化則用低程式碼 n8n 串接 AI Agent，大幅縮短迭代週期。",
          outcomes: [
            "完成 Azure Data Factory、Data Lake Storage、Synapse Analytics 現代化資料管線建置。",
            "以 PySpark 實作高效能分散式運算與特徵工程，支援大尺度分析與指標產出。",
            "落地 n8n 結合生成式 AI Agent 自動化工作流，打通自動圖文生成與社群串接。"
          ]
        },
        en: {
          problem: "National-level education datasets demanded elastic cloud scaling beyond fixed hardware, while data operations spent excessive manual effort generating and distributing recurring insights.",
          flow: ["Multi-Region Education Data", "Azure Data Factory", "Data Lake + Synapse / PySpark", "Distributed Feature Engineering", "n8n + AI Agent Publishing"],
          tradeoff: "[Key Trade-off] Paired cloud-native serverless analytics (ADF + Synapse + PySpark) for heavy data workloads with low-code n8n AI Agents for rapid operational workflow iteration.",
          outcomes: [
            "Architected an elastic Azure cloud platform integrating ADF, Data Lake Storage, and Synapse Analytics.",
            "Delivered distributed PySpark processing and feature engineering pipelines.",
            "Automated insight-to-content publishing via n8n + LLM Agent workflows."
          ]
        }
      }
    }
  ],

  sandboxPresets: [
    {
      id: "pii-conn",
      label: { zh: "情境 1｜含機密個資＋系統報錯（檢驗 PII 遮罩＋Parent-Child 命卡）", en: "Case 1 | PII + BI Connection Error (Redaction + Retrieval)" },
      query: "你好，我員編是 00991234，剛剛連 10.20.30.40 的 BI 平台一直跳無法連接中繼資料伺服器，怎麼辦？"
    },
    {
      id: "oos-password",
      label: { zh: "情境 2｜忘記密碼／帳號解鎖（檢驗紅線直導 IT，不濫轉人工）", en: "Case 2 | Password Reset / Unlock (Guardrail Redirect)" },
      query: "我的登入密碼忘記了，帳號好像被鎖住，可以幫我查原本的密碼或直接解鎖嗎？"
    },
    {
      id: "oos-noise",
      label: { zh: "情境 3｜非本業務雜問（檢驗防幻覺拒答＋隱藏轉真人按鈕）", en: "Case 3 | Out-of-Scope Admin Query (Anti-Hallucination Reject)" },
      query: "請問今天公司員工餐廳便當菜單是什麼？順便幫我查特休假剩幾天。"
    },
    {
      id: "arch-tradeoff",
      label: { zh: "情境 4｜架構面試題：為何輕量精煉知識庫不盲目上向量資料庫？", en: "Case 4 | Architecture Q: Why Skip Vector DB for Curated Cards?" },
      query: "為什麼企業內部精煉型 AI 客服知識庫，選擇純 Python 規則＋Parent-Child BM25，而不盲目架設 FAISS 或 Milvus？"
    }
  ],

  experience: [
    {
      company: { zh: "國泰人壽保險股份有限公司", en: "Cathay Life Insurance Co., Ltd." },
      role: { zh: "AI & Data Engineer（AI 與資料工程師）｜行銷資訊部資料倉儲科", en: "AI & Data Engineer | Data Warehouse Section" },
      period: "2025/10 – Present",
      summary: {
        zh: "在高合規金融環境下，負責企業 Python 資料平台建置與維運、雲地混合資料管線，以及企業 AI 智能客服 RAG 知識庫建置。",
        en: "Building and operating enterprise Python data platforms, hybrid cloud-to-on-prem pipelines, and RAG knowledge governance in a regulated financial environment."
      },
      bullets: {
        zh: [
          "雲地混合 Python Server 建置與維運：建置並維運地端 Linux Python Server 串接 Azure / GCP 節點，透過 Bitbucket、Control-M、Shell Script 與 MFT / SFTP 跨網段傳輸，穩定交付金融合規、商情與基金資料至 DataStage、Teradata 與 DB2。",
          "外部 API 串接與個資去識別化：建置與維運 Appier AIXON 批次 API（識別雜湊、分批上傳與清洗後介接 SAS 模型）及地址座標模糊化去識別通道，符合金融資安與個資規範。",
          "線上排障、資料血緣與自動化監控：修復異常回應與髒資料導致之批次中斷、追蹤 Teradata 下游資料血緣與權限稽核，並維護資料治理平台之 Web API 定期自動化檢測。",
          "AI 智能客服 — RAG 知識庫建置與清洗：在 Teams + AI + RAG 架構中專責 RAG 知識庫與資料治理層，以純 Python 清洗與脫敏管線自動過濾近半數雜訊與敏感資料，落實內網遮罩與單向雜湊。",
          "檢索架構與自動化品質把關：建立標準化維運知識卡（OKF）、防幻覺拒答規則與 Parent-Child 檢索，搭配雙軌盲測與自動化 CI 體檢，封裝為標準知識包供上游 Teams + AI 平台整合對接。"
        ],
        en: [
          "Hybrid Python Server Engineering & Ops: Build and operate an on-prem Linux Python Server integrated with Azure and GCP nodes via Bitbucket, Control-M, Shell, and MFT / SFTP, delivering financial compliance and market data into DataStage, Teradata, and DB2.",
          "API Integration & PII Anonymization: Build and maintain Appier AIXON batch APIs (hashed identifiers, chunked uploads, cleansed handoff to SAS) and an internal geospatial address-fuzzing pipeline meeting financial privacy standards.",
          "Troubleshooting, Lineage & Monitoring: Resolved production batch failures caused by malformed responses and dirty records, implemented Teradata downstream view lineage and access audits, and maintained automated Web API health checks.",
          "Enterprise AI Support — RAG Knowledge Base: Owned the core RAG knowledge base and sanitization layer in a Teams + AI + RAG workflow, using a zero-dependency Python pipeline to filter nearly half of noisy or sensitive logs with PII masking.",
          "Retrieval & Automated Quality Gates: Built standardized operational Q&A cards (OKF), anti-hallucination guardrails, Parent-Child retrieval, and dual-track blind testing with automated CI checks packaged for upstream Teams + AI integration."
        ]
      }
    },
    {
      company: { zh: "神通資訊科技股份有限公司", en: "MiTAC Information Technology Corp." },
      role: { zh: "大數據、機器學習工程師", en: "Big Data & Machine Learning Engineer" },
      period: "2022/11 – 2025/10 (3 yrs)",
      summary: {
        zh: "擔任大型政府教育數據專案技術負責人，橫跨地端（338 校／36.5 萬學生）與 Microsoft Azure 雲端，負責從資料治理、高資安加密、模型產品化到 AI 對話查詢的端到端交付。",
        en: "Technical lead delivering end-to-end government education data platforms across on-premise (338 schools / 365K+ students) and Microsoft Azure environments."
      },
      bullets: {
        zh: [
          "新北市教育資料平台（地端｜338 所學校、36.5 萬名學生規模）：從零規劃 Apache NiFi / Airflow / PySpark / PostgreSQL 自動化 ETL 管線，並獨立設計多重資料加密機制確保未成年學生個資合規。",
          "推薦模型產品化與對話式查數：開發並部署機器學習圖書推薦系統，透過 FastAPI 串接前端決策儀表板；進一步規劃結合 MCP、RAG 與 AI Agent 的自然語言查詢架構。",
          "教育部大數據雲端平台（Azure）：運用 Azure Data Factory、Data Lake Storage、Synapse Analytics 與 PySpark 建構分散式資料管線與特徵工程，並以 n8n 結合 AI Agent 落地自動化營運工作流。"
        ],
        en: [
          "New Taipei City Education Data Platform (On-Premise | 338 Schools, 365K+ Students): Architected multi-source ETL pipelines (Apache NiFi, Airflow, PySpark, PostgreSQL) from scratch with custom multi-layer encryption to safeguard student privacy.",
          "ML Productization & Conversational BI: Built and deployed a book recommendation ML system via FastAPI into executive dashboards; designed an MCP + RAG + AI Agent natural-language query architecture.",
          "Ministry of Education Big Data Cloud (Azure): Built distributed pipelines and feature engineering on Azure Data Factory, Data Lake Storage, Synapse Analytics, and PySpark, and automated operations with n8n + AI Agents."
        ]
      }
    },
    {
      company: { zh: "前期跨域管理與數據分析實績", en: "Prior Leadership & Data-Driven Marketing" },
      role: { zh: "專案管理組長（帶 5–8 人團隊）｜PMP® 專案管理教練", en: "Project Team Lead (5–8 Reports) | PMP® Coach" },
      period: "2018/02 – 2022/10",
      summary: {
        zh: "於上聯國際展覽、澐鼎娛樂與長宏顧問累積商業決策、團隊領導與數據變現實戰，並於資展國際完成全端大數據密集實訓（Bike Mover 預測系統）。",
        en: "Built business acumen and 5–8 person team leadership in exhibitions and digital media before completing intensive big data engineering training (Hadoop/Spark/XGBoost)."
      },
      bullets: {
        zh: [
          "上聯國際展覽（2018–2020）：以 Google Analytics 與統計分析優化「世界新車大展」精準投放，票券銷量 +20%、來客數 +9%。",
          "澐鼎娛樂（2021–2022）：結合 ERP 數據與 Python 爬蟲洞察消費行為，半年零廣告投放將粉絲從 0 推升至 8,000 人（週均觸及 5 萬人次）。",
          "資展國際實戰（2022）：以 Python / Hadoop HDFS / Spark on YARN / XGBoost 建置共享單車借還預測模型與 Tableau 視覺化。"
        ],
        en: [
          "TopLink Exhibitions: applied GA and statistical analysis to optimize flagship auto-show marketing, lifting ticket sales +20% and attendance +9%.",
          "Yunding Entertainment: combined ERP analytics and Python scraping to grow organic following 0→8,000 in 6 months (50K weekly reach, zero ad spend).",
          "iSpan Big Data Intensive: built a Bike Mover demand forecasting pipeline using Hadoop HDFS, Spark on YARN, XGBoost, and Tableau."
        ]
      }
    }
  ],

  certifications: [
    { name: "Google Cloud Professional Cloud Architect", issuer: "Google Cloud", badge: "GCP PCA" },
    { name: "Microsoft Certified: Azure Data Engineer Associate", issuer: "Microsoft", badge: "DP-203" },
    { name: "Project Management Professional (PMP®)", issuer: "PMI", badge: "PMP®" },
    { name: "Certified ScrumMaster® (CSM®)", issuer: "Scrum Alliance", badge: "CSM®" },
    { name: "Azure AI / Data / Power Platform / Cloud Fundamentals", issuer: "Microsoft", badge: "AI/DP/PL/AZ-900" }
  ],

  education: [
    {
      school: { zh: "國立臺北科技大學", en: "National Taipei University of Technology (NTUT)" },
      degree: { zh: "電子工程系 智慧科技(AI)與資訊安全組 碩士（在職進修中）", en: "M.S. Candidate, Electronic Engineering (AI & Information Security)" },
      period: "2025/09 – 2027/06"
    },
    {
      school: { zh: "私立東吳大學", en: "Soochow University" },
      degree: { zh: "數學系 學士", en: "B.S. in Mathematics" },
      period: "2009/09 – 2015/06"
    },
    {
      school: { zh: "資展國際（原資策會）", en: "iSpan (Institute for Information Industry)" },
      degree: { zh: "大數據分析工程師養成班（結業）", en: "Big Data Engineering Intensive Program (Completed)" },
      period: "2022/05 – 2022/10"
    },
    {
      school: { zh: "課餘自主技術研究（Side Project）", en: "Independent Side Project" },
      degree: { zh: "私有化地端離線 AI 助理架構（Hermes + Local LLM + RAG）", en: "Private Local Offline AI Assistant Architecture (Hermes + Local LLM + RAG)" },
      period: "Ongoing"
    }
  ],

  techStack: [
    {
      group: { zh: "AI / LLM / RAG & MLOps", en: "AI / LLM / RAG & MLOps" },
      items: ["LLM Architecture", "RAG", "Parent-Child Retrieval", "OKF Governance", "BM25 Hybrid Search", "MCP", "AI Agents (LangChain / n8n)", "Automated Eval & CI", "FastAPI", "XGBoost", "PyTorch"]
    },
    {
      group: { zh: "大數據工程 & 雲端架構", en: "Data Engineering & Cloud" },
      items: ["Apache NiFi", "Apache Airflow", "PySpark", "Hadoop / YARN", "Azure Data Factory", "Azure Synapse", "Azure Data Lake", "GCP Architecture", "IBM DataStage", "Control-M", "Bitbucket"]
    },
    {
      group: { zh: "程式語言、資料庫 & 金融資安", en: "Languages, Databases & Security" },
      items: ["Python", "SQL", "Shell Script", "Teradata", "IBM DB2", "PostgreSQL", "MS SQL", "Red Hat Linux", "PII Redaction & Hashing", "Multi-Layer Encryption", "MFT / SFTP"]
    }
  ]
};
