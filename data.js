/**
 * 陳傳仁（Chuan-Jen Chen）個人履歷網站核心資料檔（B 雙欄極簡編輯版｜繁中 / EN）
 * 日常維護只需改這 1 份檔案即可更新全站內容。
 */

window.PORTFOLIO_DATA = {
  profile: {
    email: "chwanrenchen@gmail.com",
    links: {
      github: "https://github.com/Chuan-JenChen",
      linkedin: "https://www.linkedin.com/in/jj20061210/"
    }
  },

  i18n: {
    zh: {
      name: "陳傳仁",
      nameSub: "Chuan-Jen Chen",
      role: "AI & Data Engineer · 國泰人壽",
      tagline: "把高合規資料管線寫穩，也讓企業 AI／RAG 知識治理能真正上線維運。",
      navAbout: "關於我",
      navExperience: "工作經歷",
      navProjects: "代表專案",
      navCredentials: "認證與學歷",
      projectsHint: "點任一列展開背景與架構取捨",
      certHeading: "國際認證",
      eduHeading: "學歷與課餘研究",
      stackHeading: "常用技術",
      resumeLink: "單欄履歷 PDF",
      themeToLight: "暖紙白",
      themeToDark: "暖碳黑",
      copyEmail: "Email",
      copiedEmail: "已複製 Email",
      detailProblem: "背景與限制",
      detailTradeoff: "工程取捨",
      detailOutcome: "交付成果",
      colophon:
        '目前定居台北，歡迎交流高合規資料平台、企業 AI／RAG 應用或工程職缺，可直接寄信至 <a href="mailto:chwanrenchen@gmail.com">chwanrenchen@gmail.com</a>。<br />以原生 HTML / CSS / JS 手寫建置，無第三方追蹤腳本。'
    },
    en: {
      name: "Chuan-Jen Chen",
      nameSub: "陳傳仁",
      role: "AI & Data Engineer · Cathay Life",
      tagline: "Building dependable high-compliance data pipelines and production RAG knowledge systems.",
      navAbout: "About",
      navExperience: "Experience",
      navProjects: "Projects",
      navCredentials: "Credentials",
      projectsHint: "Click any project to read trade-offs",
      certHeading: "Certifications",
      eduHeading: "Education & Side Project",
      stackHeading: "Core Stack",
      resumeLink: "Resume PDF",
      themeToLight: "Paper",
      themeToDark: "Charcoal",
      copyEmail: "Email",
      copiedEmail: "Email copied",
      detailProblem: "Context & Constraints",
      detailTradeoff: "Engineering Trade-off",
      detailOutcome: "Outcomes",
      colophon:
        'Based in Taipei. Open to Senior AI, LLM/RAG, and Data Engineering discussions—reach me at <a href="mailto:chwanrenchen@gmail.com">chwanrenchen@gmail.com</a>.<br />Hand-crafted with plain HTML, CSS, and JavaScript. No frameworks, no trackers.'
    }
  },

  about: {
    zh: [
      "我從商業端帶 <strong>5–8 人團隊</strong>起家，後來一路深入資料工程與 AI 系統建置，因為我相信真正能落地的系統，必須同時懂業務邊界，也能把底層架構與日常維運做穩。目前在<strong>國泰人壽</strong>擔任 AI 與資料工程師，同時於<strong>國立臺北科技大學「智慧科技（AI）與資訊安全組」</strong>進修碩士，並持有 <strong>GCP Professional Cloud Architect</strong>、<strong>Azure Data Engineer (DP-203)</strong>、<strong>PMP®</strong> 與 <strong>CSM®</strong> 認證。",
      "多數企業資料與 AI 專案卡關，不是輸在模型不夠大，而是輸在原始資料雜亂、個資合規邊界不清，以及上線前缺乏自動化驗證。在國泰人壽，我負責建置並維運地端 Linux Python Server 串接 Azure / GCP 的跨網段管線（Control-M / DataStage / Teradata / DB2），並在 Teams + AI + RAG 智能客服架構中專責核心 RAG 知識庫、歷史工單清洗脫敏與自動化盲測 CI 把關。",
      "在此之前，我在<strong>神通資科</strong>任職 3 年，擔任大型政府教育數據專案技術負責人，主導涵蓋 <strong>338 所學校、36.5 萬名學生</strong>的「新北市教育資料平台」地端 ETL、多重加密、FastAPI 推薦系統與 MCP + RAG 查詢架構，以及「教育部大數據雲端平台」的 Azure 分散式分析與 n8n AI Agent 自動化。課餘則持續研究私有化地端離線 AI 助理（<strong>Hermes + Local LLM + RAG</strong>）。"
    ],
    en: [
      "I started my career leading <strong>5–8 person commercial teams</strong> before moving deep into data and AI engineering—because dependable systems require both business clarity and solid operational execution. Today, I am an AI &amp; Data Engineer at <strong>Cathay Life Insurance</strong> and an M.S. candidate in AI &amp; Information Security at <strong>NTUT</strong>, holding <strong>GCP Professional Cloud Architect</strong>, <strong>Azure Data Engineer (DP-203)</strong>, <strong>PMP®</strong>, and <strong>CSM®</strong> certifications.",
      "Most enterprise data and AI projects stall not because models are too small, but because source data is noisy, privacy boundaries are unclear, and releases lack automated verification. At Cathay Life, I build and operate an on-prem Linux Python Server integrated with Azure and GCP pipelines (Control-M, DataStage, Teradata, DB2), and owned the core RAG knowledge base, sanitization/PII masking pipeline, and automated CI evaluation layer inside a Teams + AI + RAG customer support workflow.",
      "Previously, I spent three years at <strong>MiTAC</strong> as technical lead for large-scale government data platforms—architecting on-prem ETL, multi-layer encryption, FastAPI recommendation serving, and MCP + RAG conversational query design for the New Taipei City Education Platform (<strong>338 schools, 365K+ students</strong>), alongside Azure Synapse/PySpark pipelines and n8n AI Agent workflows for the Ministry of Education. Outside work, I explore private local AI assistant architectures (<strong>Hermes + Local LLM + RAG</strong>)."
    ]
  },

  experience: [
    {
      period: { zh: "2025/10 — 現在", en: "2025/10 — Present" },
      role: { zh: "AI & Data Engineer", en: "AI & Data Engineer" },
      company: { zh: "國泰人壽保險股份有限公司", en: "Cathay Life Insurance" },
      bullets: {
        zh: [
          "<strong>雲地混合 Python Server 建置與維運</strong>：建置並維運地端 Linux Python Server 串接 Azure / GCP 節點，透過 Bitbucket、Control-M、Shell Script 與 MFT / SFTP 跨網段傳輸，穩定交付金融合規、商情與基金資料至 DataStage、Teradata 與 DB2。",
          "<strong>外部 API 串接與個資去識別化</strong>：建置與維運 Appier AIXON 批次 API（識別雜湊、分批上傳與清洗後介接 SAS 模型）及地址座標模糊化去識別通道，符合金融資安與個資規範。",
          "<strong>線上排障、血緣與監控</strong>：修復異常回應與髒資料導致之批次中斷、追蹤 Teradata 下游資料血緣與權限稽核，並維護資料治理平台之 Web API 定期自動化檢測。",
          "<strong>AI 智能客服 RAG 知識庫與清洗</strong>：在 Teams + AI + RAG 架構中專責 RAG 知識庫與資料治理層，以純 Python 管線自動過濾近半數雜訊與敏感資料，落實內網遮罩與單向雜湊。",
          "<strong>檢索與自動化品質把關</strong>：建立標準化維運知識卡（OKF）、防幻覺拒答規則與 Parent-Child 檢索，搭配雙軌盲測與自動化 CI 體檢，封裝對接上游 Teams + AI 平台。"
        ],
        en: [
          "<strong>Hybrid Python Server Engineering &amp; Ops</strong>: Build and operate an on-prem Linux Python Server integrated with Azure and GCP nodes via Bitbucket, Control-M, Shell, and MFT / SFTP into DataStage, Teradata, and DB2.",
          "<strong>API Integration &amp; PII Anonymization</strong>: Build and maintain Appier AIXON batch APIs (hashed identifiers, chunked uploads, cleansed handoff to SAS) and a geospatial address-fuzzing pipeline.",
          "<strong>Troubleshooting, Lineage &amp; Monitoring</strong>: Resolved production batch failures from malformed feeds, implemented Teradata downstream view lineage and access audits, and maintained automated Web API health checks.",
          "<strong>Enterprise AI Support — RAG Knowledge Base</strong>: Owned the core RAG knowledge base and sanitization layer in a Teams + AI + RAG workflow, filtering nearly half of noisy or sensitive logs with PII masking.",
          "<strong>Retrieval &amp; Quality Gates</strong>: Built standardized OKF cards, anti-hallucination guardrails, Parent-Child retrieval, and dual-track blind testing with automated CI checks for upstream integration."
        ]
      },
      tags: ["Python", "RAG / OKF", "Azure", "GCP", "Control-M", "DataStage", "Teradata", "DB2"]
    },
    {
      period: { zh: "2022/11 — 2025/10", en: "2022/11 — 2025/10" },
      role: { zh: "大數據、機器學習工程師", en: "Big Data & ML Engineer" },
      company: { zh: "神通資訊科技股份有限公司", en: "MiTAC Information Technology" },
      bullets: {
        zh: [
          "<strong>新北市教育資料平台（338 所學校、36.5 萬名學生）</strong>：從零規劃 Apache NiFi / Airflow / PySpark / PostgreSQL 自動化 ETL 管線，並獨立設計多重資料加密機制確保未成年學生個資合規。",
          "<strong>推薦模型產品化與對話查數</strong>：開發並部署機器學習圖書推薦系統，透過 FastAPI 串接前端決策儀表板；進一步規劃結合 MCP、RAG 與 AI Agent 的自然語言查詢架構。",
          "<strong>教育部大數據雲端平台（Azure）</strong>：運用 Azure Data Factory、Data Lake Storage、Synapse Analytics 與 PySpark 建構分散式管線與特徵工程，並以 n8n 結合 AI Agent 落地自動化營運工作流。"
        ],
        en: [
          "<strong>New Taipei City Education Platform (338 Schools, 365K+ Students)</strong>: Architected multi-source ETL pipelines (Apache NiFi, Airflow, PySpark, PostgreSQL) from scratch with custom multi-layer encryption.",
          "<strong>ML Productization &amp; Conversational BI</strong>: Deployed a book recommendation ML system via FastAPI into executive dashboards and designed an MCP + RAG + AI Agent natural-language query workflow.",
          "<strong>Ministry of Education Cloud (Azure)</strong>: Built distributed pipelines and feature engineering on ADF, ADLS, Synapse Analytics, and PySpark, and automated operations with n8n + AI Agents."
        ]
      },
      tags: ["PySpark", "Airflow", "NiFi", "PostgreSQL", "FastAPI", "Azure Synapse", "MCP / Agent", "n8n"]
    },
    {
      period: { zh: "2018/02 — 2022/10", en: "2018/02 — 2022/10" },
      role: { zh: "專案組長（5–8 人）· 大數據實訓", en: "Project Lead (5–8 Reports) · Big Data Intensive" },
      company: { zh: "上聯展覽 · 澐鼎娛樂 · 長宏 · 資展國際", en: "TopLink · Yunding · PM-ABC · iSpan" },
      bullets: {
        zh: [
          "結合 ERP 數據、Python 爬蟲與 Google Analytics 統計分析驅動商業決策：「世界新車大展」票券銷量 <strong>+20%</strong>、來客數 <strong>+9%</strong>；品牌社群半年零廣告從 0 成長至 <strong>8,000 人</strong>（週均觸及 5 萬人次）。",
          "考取 PMP® 後受邀兼任專案管理教練；2022 年於資展國際完成全端大數據密集實訓（Hadoop HDFS / Spark on YARN / XGBoost 共享單車預測模型）。"
        ],
        en: [
          "Combined ERP analytics, Python scraping, and GA statistical analysis to lift flagship auto-show ticket sales by <strong>+20%</strong> (+9% attendance) and grow an organic community from 0 to <strong>8,000</strong> in six months.",
          "Served as a part-time PMP® coach, then completed intensive big data engineering training (Hadoop HDFS, Spark on YARN, XGBoost forecasting)."
        ]
      },
      tags: ["Team Lead", "PMP®", "Python", "Hadoop", "Spark", "XGBoost"]
    }
  ],

  projects: [
    {
      period: "2025 — 現在",
      periodEn: "2025 — Present",
      title: { zh: "企業 AI 智能客服 — RAG 知識庫與資料治理層", en: "Enterprise AI Support — RAG Knowledge Base & Governance" },
      org: { zh: "國泰人壽", en: "Cathay Life" },
      summary: {
        zh: "在 Teams + AI + RAG 架構中專責核心 RAG 知識庫、純 Python 工單清洗脫敏與自動化盲測 CI 把關，自動過濾近半數雜訊與敏感資料。",
        en: "Owned the core RAG knowledge base, zero-dependency Python sanitization pipeline, and automated CI evaluation layer inside a Teams + AI + RAG workflow."
      },
      tags: ["Python", "RAG", "OKF", "Parent-Child BM25", "PII Redaction", "CI Eval"],
      problem: {
        zh: "內部系統維運工單夾雜內網 IP、識別資訊、斷裂對話與缺圖空殼；若直接餵給上游 AI 平台，不僅召回雜訊高，更有合規外洩與幻覺風險。",
        en: "Raw internal support logs mixed internal IPs, identifiers, fragmented threads, and missing-image tickets—causing retrieval noise, privacy risk, and hallucination if ingested directly."
      },
      tradeoff: {
        zh: "針對精煉後的維運知識庫，刻意不上重型向量資料庫（避免額外第三方套件弱掃風險與維運債），改採「L1 純 Python 硬規則拒答＋L2 Parent-Child BM25 檢索」達成工具鏈零外部相依，並無縫對接上游企業內部 API（Codex）或 Teams Copilot。",
        en: "Deliberately skipped standalone vector infrastructure for a curated operational knowledge base—avoiding dependency CVE risk while combining L1 deterministic Python guardrails with L2 Parent-Child BM25 for clean upstream enterprise API / Teams Copilot integration."
      },
      outcomes: {
        zh: [
          "純 Python 管線自動過濾近半數無效與資安敏感工單，落實內網遮罩與單向雜湊。",
          "建立標準化 OKF 維運知識卡、非本業務防幻覺拒答規則與 Parent-Child 檢索。",
          "導入雙軌盲測與打包前自動化 CI 體檢，封裝為標準知識包交付上游整合。"
        ],
        en: [
          "Zero-dependency Python sanitizer filtered nearly half of noisy or security-sensitive logs with PII masking.",
          "Structured standardized OKF operational cards with strict out-of-scope rejection and Parent-Child retrieval.",
          "Enforced release quality via dual-track blind evaluation and automated pre-packaging CI checks."
        ]
      }
    },
    {
      period: "2025 — 現在",
      periodEn: "2025 — Present",
      title: { zh: "企業 Python Server 建置維運與雲地混合資料管線", en: "Enterprise Python Server & Hybrid Cloud-to-On-Prem Pipelines" },
      org: { zh: "國泰人壽", en: "Cathay Life" },
      summary: {
        zh: "建置並維運地端 Linux Python Server 串接 Azure / GCP 節點，跨網段交付至 DataStage、Teradata 與 DB2，含 Appier API、座標去識別與血緣稽核。",
        en: "Build and operate an on-prem Linux Python Server bridging Azure/GCP nodes into DataStage, Teradata, and DB2—covering Appier APIs, geo-fuzzing, and lineage audits."
      },
      tags: ["Linux", "Python", "Azure / GCP", "Control-M", "DataStage", "Teradata", "DB2"],
      problem: {
        zh: "金融合規、商情與行銷標籤需每日跨安全網段穩定落地至核心倉儲，同時面對外部髒資料中斷、嚴格個資規範與下游權限稽核要求。",
        en: "Regulated compliance and market feeds required daily cross-zone delivery under strict PII anonymization mandates, brittle upstream feeds, and downstream access audits."
      },
      tradeoff: {
        zh: "優先確保金融生產環境的可稽核性與批次韌性：以 Bitbucket、Control-M、Shell Script 與 MFT / SFTP 標準化跨網段落地，輔以 Teradata 血緣盤點與 Web API 定期健康監控。",
        en: "Prioritized auditability and batch resilience across isolated network zones by standardizing Bitbucket, Control-M, and MFT/SFTP transfers alongside Teradata view lineage checks and periodic synthetic Web API monitoring."
      },
      outcomes: {
        zh: [
          "穩定串接 Azure / GCP 節點與地端 Python Server，交付至 DataStage、Teradata 與 DB2。",
          "維運 Appier AIXON 加密批次 API 介接 SAS 模型，及地址座標模糊化去識別通道。",
          "修復異常回應與髒資料造成之夜間批次中斷，落實 Teradata 血緣權限稽核與 Web API 自動檢測。"
        ],
        en: [
          "Operate hybrid cloud-to-on-prem pipelines delivering compliance and market feeds into DataStage, Teradata, and DB2.",
          "Maintain encrypted Appier AIXON batch APIs for SAS modeling and geospatial address-fuzzing pipelines.",
          "Resolved production failures from malformed upstream feeds and institutionalized lineage audits and API health checks."
        ]
      }
    },
    {
      period: "2022 — 2025",
      periodEn: "2022 — 2025",
      title: { zh: "新北市教育資料平台 — 地端高資安 ETL、推薦系統與 MCP/RAG", en: "New Taipei City Education Platform — ETL, RecSys & MCP/RAG" },
      org: { zh: "神通資科", en: "MiTAC" },
      summary: {
        zh: "涵蓋 338 所學校、36.5 萬名學生。從零建置 NiFi / Airflow / PySpark / PostgreSQL 多重加密 ETL、FastAPI 圖書推薦系統與 MCP + RAG 對話查詢。",
        en: "Serving 338 schools and 365K+ students with on-prem multi-encrypted ETL, FastAPI book recommendation serving, and MCP + RAG natural-language querying."
      },
      tags: ["NiFi", "Airflow", "PySpark", "PostgreSQL", "FastAPI", "MCP", "RAG"],
      problem: {
        zh: "338 校系統資料分散成孤島且含未成年學生高度敏感個資；業務端查數仰賴層層報表點擊，難以即時取用底層數據。",
        en: "Data across 338 schools was siloed with strict student privacy mandates, while non-technical staff struggled to extract raw data behind static reports."
      },
      tradeoff: {
        zh: "在封閉地端環境將 ETL 排程層（NiFi / Airflow）、多重加密資料層（PostgreSQL）與推論層（FastAPI）解耦，讓後續擴充推薦模型與 MCP / RAG 查詢介面完全不觸碰底層安全邊界。",
        en: "Decoupled ETL orchestration (NiFi/Airflow), multi-encrypted storage (PostgreSQL), and ML serving (FastAPI) so downstream recommendation and MCP/RAG interfaces iterate without altering security boundaries."
      },
      outcomes: {
        zh: [
          "交付跨多源自動化 ETL 與多重加密機制，穩定服務 338 校、36.5 萬名學生。",
          "獨立開發圖書推薦模型並透過 FastAPI 上線串接決策儀表板。",
          "規劃 MCP + RAG + AI Agent 自然語言查數架構，實現「以對話取代點擊」。"
        ],
        en: [
          "Delivered multi-source ETL and multi-layer encryption serving 338 schools and 365K+ students.",
          "Shipped a production ML book recommender via FastAPI integrated into executive dashboards.",
          "Designed an MCP + RAG + AI Agent interface enabling conversational dataset retrieval."
        ]
      }
    },
    {
      period: "2023 — 2025",
      periodEn: "2023 — 2025",
      title: { zh: "教育部大數據雲端平台與 n8n AI Agent 自動化營運", en: "Ministry of Education Azure Cloud & n8n AI Agent Automation" },
      org: { zh: "神通資科", en: "MiTAC" },
      summary: {
        zh: "運用 Microsoft Azure（ADF / ADLS / Synapse）與 PySpark 建構高彈性雲端分析平台，並以 n8n 結合 AI Agent 自動化數據營運工作流。",
        en: "Built elastic cloud analytics on Azure ADF, ADLS, Synapse, and PySpark, paired with n8n + AI Agent workflows for operational automation."
      },
      tags: ["Azure ADF", "Synapse", "ADLS", "PySpark", "n8n", "AI Agent"],
      problem: {
        zh: "跨縣市教育數據需要彈性雲端擴充算力，同時營運團隊耗費大量重複人力在例行圖文產出與發佈。",
        en: "National education datasets demanded elastic cloud scaling while operations spent heavy manual effort on recurring content generation and publishing."
      },
      tradeoff: {
        zh: "底層重算力走 Azure 原生無伺服器／分散式管線（ADF + Synapse + PySpark）壓低維運成本；上層營運流程用低程式碼 n8n 串接 AI Agent 加快業務迭代。",
        en: "Paired cloud-native serverless analytics (ADF + Synapse + PySpark) for heavy workloads with low-code n8n AI Agents for rapid operational iteration."
      },
      outcomes: {
        zh: [
          "建置 Azure Data Factory、Data Lake Storage、Synapse Analytics 現代化資料管線。",
          "以 PySpark 完成分散式運算與特徵工程，支援跨縣市指標產出。",
          "落地 n8n + AI Agent 工作流，縮減重複人工營運工時。"
        ],
        en: [
          "Architected Azure Data Factory, ADLS, and Synapse Analytics pipelines.",
          "Implemented distributed PySpark processing and feature engineering.",
          "Automated insight-to-content workflows with n8n and generative AI Agents."
        ]
      }
    }
  ],

  certifications: [
    { name: "Google Cloud Professional Cloud Architect", sub: "Google Cloud", meta: "GCP PCA" },
    { name: "Microsoft Azure Data Engineer Associate", sub: "Microsoft", meta: "DP-203" },
    { name: "Project Management Professional (PMP®)", sub: "PMI", meta: "PMP®" },
    { name: "Certified ScrumMaster® (CSM®)", sub: "Scrum Alliance", meta: "CSM®" },
    { name: "Microsoft Azure Fundamentals Suite", sub: "AI-900 · DP-900 · PL-900 · AZ-900", meta: "Azure ×4" }
  ],

  education: [
    {
      name: { zh: "國立臺北科技大學", en: "National Taipei University of Technology (NTUT)" },
      sub: { zh: "電子工程系 智慧科技(AI)與資訊安全組 碩士（在職進修中）", en: "M.S. Candidate, Electronic Engineering (AI & Information Security)" },
      meta: "2025 — 2027"
    },
    {
      name: { zh: "私立東吳大學", en: "Soochow University" },
      sub: { zh: "數學系 學士", en: "B.S. in Mathematics" },
      meta: "2009 — 2015"
    },
    {
      name: { zh: "資展國際（原資策會）", en: "iSpan (Institute for Information Industry)" },
      sub: { zh: "大數據分析工程師養成班（結業）", en: "Big Data Engineering Intensive Program" },
      meta: "2022"
    },
    {
      name: { zh: "課餘研究（Side Project）", en: "Side Project" },
      sub: { zh: "私有化地端離線 AI 助理架構（Hermes + Local LLM + RAG）", en: "Private Local Offline AI Assistant Architecture (Hermes + Local LLM + RAG)" },
      meta: "Ongoing"
    }
  ],

  techStack: [
    {
      label: { zh: "AI / LLM / RAG", en: "AI / LLM / RAG" },
      items: "LLM Application, RAG, Parent-Child Retrieval, OKF Governance, BM25, MCP, AI Agents (LangChain / n8n), Automated Eval & CI, FastAPI, XGBoost, PyTorch"
    },
    {
      label: { zh: "Data & Cloud", en: "Data & Cloud" },
      items: "Python, SQL, PySpark, Apache Airflow, Apache NiFi, Azure (ADF / Synapse / ADLS), GCP, IBM DataStage, Control-M, Bitbucket, MFT / SFTP"
    },
    {
      label: { zh: "DB & Security", en: "DB & Security" },
      items: "Teradata, IBM DB2, PostgreSQL, MS SQL, Red Hat Linux, Shell Script, Financial PII Redaction, Multi-Layer Encryption"
    }
  ]
};
