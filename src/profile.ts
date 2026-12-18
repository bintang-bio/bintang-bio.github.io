export const openToRemoteWork = true;
export function profile(id: boolean) {
  const t = (en: string, indonesian: string) => (id ? indonesian : en);
  const nav = {
    journey: t("Journey", "Karier"),
    work: t("Work", "Proyek"),
    stack: "Stack",
    ai: "AI",
    rust: "Rust",
    about: t("About", "Profil"),
    contact: t("Contact", "Kontak"),
  };
  const jobs = [
    [
      "2016 — 2019",
      "Bank Jateng",
      "Programmer",
      t(
        "Connected bank middleware to local government systems.",
        "Menghubungkan sistem bank dengan layanan pemerintah daerah.",
      ),
    ],
    [
      "2019 — 2020",
      "Inspira Solusi Indonesia",
      "Java Developer",
      t(
        "Created the company’s first Java starter and coding standards.",
        "Menyusun fondasi proyek Java dan standar penulisan kode.",
      ),
    ],
    [
      "2020 — " + t("Now", "Kini"),
      "Akar Inti Teknologi",
      "Backend Developer Lead",
      t(
        "Leading backend development for banking, fintech and retail.",
        "Memimpin pengembangan backend untuk perbankan, fintech, dan ritel.",
      ),
    ],
  ];
  const projects = [
    [
      "billing",
      "Tech Lead",
      t("Fuel retail billing", "Tagihan ritel BBM"),
      t(
        "I led development of core billing and payment middleware for fuel stations and convenience stores across Java.",
        "Saya memimpin pengembangan sistem tagihan dan middleware pembayaran untuk SPBU dan minimarket di Pulau Jawa.",
      ),
      "Java · Spring Boot · Microservices",
    ],
    [
      "kyc",
      "Tech Lead",
      t("Customer verification", "Verifikasi pelanggan"),
      t(
        "I led database design and integration with the national population registry for a finance company.",
        "Saya memimpin desain basis data dan integrasi layanan kependudukan untuk perusahaan pembiayaan.",
      ),
      "KYC · API · Spring Boot",
    ],
    [
      "hermes",
      t("Creator", "Penggagas"),
      "Hermes",
      t(
        "I built the Spring Boot starter adopted by our company. Claude Code skills guide implementation and ArchUnit checks package boundaries.",
        "Saya membuat starter Spring Boot yang menjadi standar perusahaan. Skill Claude Code memandu implementasi dan ArchUnit memeriksa struktur paket.",
      ),
      "Spring Boot · ArchUnit · Claude Code",
    ],
    [
      "branch",
      "Java Developer",
      t("Branch terminals", "Terminal kantor cabang"),
      t(
        "I built the backend connecting a bank’s customer service software to dual-screen terminals.",
        "Saya membangun backend yang menghubungkan aplikasi layanan nasabah dengan terminal dua layar di bank.",
      ),
      "Java · Hardware integration",
    ],
    [
      "lpg",
      "Java Developer",
      t("LPG ordering", "Pemesanan LPG"),
      t(
        "I designed middleware to connect subsidized LPG orders to a bank’s payment system.",
        "Saya merancang middleware untuk menghubungkan pemesanan LPG bersubsidi dengan sistem pembayaran bank.",
      ),
      "Microservices · API",
    ],
    [
      "tax",
      "Programmer",
      t("Regional taxes and levies", "Pajak dan retribusi daerah"),
      t(
        "I connected local government applications to a regional bank for real-time payment validation.",
        "Saya menghubungkan aplikasi pemerintah daerah dengan bank daerah untuk validasi pembayaran secara real-time.",
      ),
      "jPOS · H2H",
    ],
  ];
  const stack = [
    [
      "Backend",
      "Java, Spring Boot, Spring Security, jPOS, REST, GraphQL\nRust (" +
        t("learning", "sedang dipelajari") +
        "): Cargo, Tokio, Clap",
    ],
    [
      t("Architecture", "Arsitektur"),
      "Microservices, event-driven architecture, DDD, API Gateway",
    ],
    ["Data", "PostgreSQL, Oracle, MySQL, MongoDB, Redis"],
    [
      t("Quality", "Pengujian"),
      "JUnit, Mockito, Testcontainers, ArchUnit, SonarQube",
    ],
    ["DevOps", "Docker, Kubernetes, Git, Maven, Gradle"],
    [
      t("Integration & security", "Integrasi & keamanan"),
      "H2H, OAuth 2.0, JWT, TLS",
    ],
  ];
  const foundations = [
    [
      t("Base code & guardrails", "Fondasi kode & guardrail"),
      t(
        "I start with a shared codebase. ArchUnit rules and tests enforce service boundaries and coding standards.",
        "Saya menyiapkan fondasi kode bersama. Aturan ArchUnit dan tes menjaga batas layanan serta standar kode.",
      ),
    ],
    [
      t("Design system", "Sistem desain"),
      t(
        "I define reusable components, visual rules and interaction states before agents build the interface.",
        "Saya menetapkan komponen, aturan visual, dan perilaku interaksi sebelum agen membangun antarmuka.",
      ),
    ],
    [
      t("Kanban for the SDLC", "Kanban untuk SDLC"),
      t(
        "I track each task from planning through development, review and release on a Kanban board such as Linear.",
        "Saya melacak tugas dari perencanaan, pengembangan, dan tinjauan hingga rilis di papan Kanban, misalnya Linear.",
      ),
    ],
  ];
  const steps = [
    [
      t("Code", "Kode"),
      t("AI-assisted development", "Pengembangan dengan agen AI"),
    ],
    [
      t("Guardrail checks", "Cek guardrail"),
      t("Tests and architecture rules", "Tes dan aturan arsitektur"),
    ],
    [
      "Pull request",
      t("Human review and approval", "Tinjauan dan persetujuan manusia"),
    ],
    ["Deploy", t("Only after approval", "Setelah disetujui")],
  ];
  return { t, nav, jobs, projects, stack, foundations, steps };
}
