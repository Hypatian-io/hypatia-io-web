export const CONTACT_EMAIL = "saad@hypatian.io";
export const BLOG_URL = "https://blog.hypatian.io";
export const FEATURED_BLOG_POST_URL = "https://blog.hypatian.io/posts/coraza-waf-k8s-defense/";
export const GITHUB_ORG_URL = "https://github.com/Hypatian-io";
export const WAF_REPO_URL = "https://github.com/Hypatian-io/coraza-waf-k8s-defense";
export const BROCHURE_PDF_URL = "/hypatian-security-audit-pricing-brochure.pdf";

export interface Capability {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  bullets: string[];
  deliverables: string[];
  pricingNote: string;
  pricingLink: string;
}

export interface PentestTier {
  id: string;
  tierLabel: string;
  name: string;
  price: string;
  priceUnit: string;
  timeline: string;
  featured?: boolean;
  bullets: string[];
}

export interface InclusionItem {
  title: string;
  detail: string;
}

export interface WorkflowPhase {
  step: string;
  title: string;
  detail: string;
}

export interface BlogTelemetryShot {
  title: string;
  caption: string;
  imageUrl: string;
}

export interface ResearchPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  status: "Published" | "Series";
  url: string;
  repoUrl?: string;
  summary: string;
  tags: string[];
  previewImage?: string;
  telemetryShots?: BlogTelemetryShot[];
}

export const RESEARCH_POSTS: ResearchPost[] = [
  {
    id: "coraza-waf-k8s-defense",
    title:
      "Building an Autonomous Cloud-Native Defense Stack: Coraza WAF v3, OpenSearch Analytics, and Automated Threat Response on Kubernetes",
    category: "Cyber Defense",
    readTime: "18 min read",
    status: "Published",
    url: FEATURED_BLOG_POST_URL,
    repoUrl: WAF_REPO_URL,
    summary:
      "Step-by-step production guide to deploying pure Go Coraza WAF v3, in-memory Fluent Bit log sidecars, OWASP Top 10 mitigation, OpenSearch SIEM & Security Analytics, real-time GeoIP correlation, and self-healing attacker IP quarantine on Kubernetes.",
    tags: [
      "Coraza WAF v3",
      "OpenSearch SIEM",
      "Security Analytics",
      "Fluent Bit",
      "IP Quarantine",
    ],
    previewImage: "https://blog.hypatian.io/images/opensearch_dashboard_waf_top.png",
    telemetryShots: [
      {
        title: "WAF Telemetry Overview",
        caption: "Real-time Coraza v3 request filtering, OWASP CRS rule hits, and GeoIP source mapping.",
        imageUrl: "https://blog.hypatian.io/images/opensearch_dashboard_waf_top.png",
      },
      {
        title: "OpenSearch Security Analytics",
        caption: "SIEM correlation detectors, burst monitors, and P1–P4 alert pipelines.",
        imageUrl: "https://blog.hypatian.io/images/opensearch_dashboard_security_analytics.png",
      },
      {
        title: "Automated IP Quarantine",
        caption: "Dynamic SecLang blocklist enforcement with zero-downtime hot reload.",
        imageUrl: "https://blog.hypatian.io/images/coraza_waf_blocked_ips_tab.png",
      },
    ],
  },
];

export const UPCOMING_RESEARCH_SERIES: ResearchPost[] = [
  {
    id: "longhorn-galera-storage",
    title: "Resilient Distributed Storage: Operating Longhorn Block Volumes & MariaDB Galera on Kubernetes",
    category: "Systems & Infrastructure",
    readTime: "Architecture Series",
    status: "Series",
    url: `${BLOG_URL}/#articles`,
    summary:
      "Architecting zero-data-loss multi-master relational replication across hybrid bare-metal nodes, replica engine performance tuning, and automated disaster recovery.",
    tags: ["Longhorn", "MariaDB Galera", "Kubernetes", "HA Storage"],
  },
  {
    id: "zero-trust-edge-ingress",
    title: "Zero-Trust Edge Ingress: MetalLB Layer 2, Traefik, and Pure Client IP Preservation",
    category: "Cyber Defense",
    readTime: "Architecture Series",
    status: "Series",
    url: `${BLOG_URL}/#articles`,
    summary:
      "Preserving true client source IPs through Kubernetes NodePort and LoadBalancer hops using externalTrafficPolicy Local, proxy protocol, and kernel packet steering.",
    tags: ["MetalLB", "Traefik", "Zero-Trust Ingress", "Client IP Preservation"],
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: "cyber-defense",
    title: "Cyber Defense Engineering",
    shortTitle: "Cyber Defense",
    summary:
      "Cloud-native ingress protection, SIEM pipelines, and automated threat response engineered for production Kubernetes and web workloads.",
    bullets: [
      "Coraza v3 WAF deployment, OWASP CRS tuning, and path-aware rate limiting without false-positive lockouts",
      "OpenSearch Security Analytics & SIEM log ingestion via Fluent Bit with real-time GeoIP enrichment",
      "Self-healing attacker IP quarantine loops and severity-tiered (P1–P4) alerting pipelines",
      "Kubernetes ingress hardening, CA/TLS remediation, and network segmentation",
    ],
    deliverables: [
      "Hardened WAF SecLang rule packs & hot-reload configs",
      "OpenSearch index mappings, dashboards & alert monitors",
      "Infrastructure-as-code manifests & operational runbooks",
    ],
    pricingNote: "Custom scoped — email saad@hypatian.io",
    pricingLink: "/contact?service=cyber-defense",
  },
  {
    id: "penetration-testing",
    title: "Penetration Testing (SAST + DAST)",
    shortTitle: "Penetration Testing",
    summary:
      "Combined white-box code analysis and live staging exploitation to uncover real business-logic, authorization, and API flaws before attackers do.",
    bullets: [
      "SAST: LLM-driven code security scans across backend handlers, auth middleware, WebSockets, and data layers",
      "DAST: Live staging scan with a dynamic request/response framework testing multi-role auth and tenant isolation",
      "BOLA/IDOR, privilege escalation, proxy IP spoofing, race condition, and injection exploitation",
      "Verified HTTP, curl, and WebSocket proof-of-concept reproductions with two free fix re-tests",
    ],
    deliverables: [
      "Fixed-scope pricing from $1,500 (Seed / MVP) to $14k+ (Enterprise)",
      "Isolated containerized staging deployment included free",
      "Reproducible PoCs, targeted patches & 60-min live readout",
    ],
    pricingNote: "Fixed tiers from $1,500",
    pricingLink: "/pricing",
  },
  {
    id: "security-audits",
    title: "Application Security Audits",
    shortTitle: "Security Audits",
    summary:
      "Exhaustive architectural and source-level security reviews modeled on STRIDE, OWASP Top 10 / API Top 10, and supply-chain CVE analysis.",
    bullets: [
      "Complete 6-domain STRIDE vulnerability register (Spoofing, Tampering, Repudiation, Info Disclosure, DoS, EoP)",
      "OWASP Top 10, API Security Top 10, and dependency / 0-day CVE advisories",
      "Visual trust-boundary, route-to-database data-flow, and multi-stage exploitation diagrams",
      "File-and-line remediation patches with encrypted Markdown + AES-256 PDF report delivery",
    ],
    deliverables: [
      "Full STRIDE + CVE findings register with severity scoring",
      "End-to-end architecture & route-to-DB Mermaid diagrams",
      "Encrypted PDF (AES-256, out-of-band key) + Markdown source",
    ],
    pricingNote: "Included in fixed pentest tiers",
    pricingLink: "/pricing",
  },
  {
    id: "incident-response",
    title: "Incident Response & Computer Forensics",
    shortTitle: "Incident Response & Forensics",
    summary:
      "Rapid containment, forensic log correlation, and root-cause investigation for compromised applications, clusters, and cloud infrastructure.",
    bullets: [
      "Breach triage, active attacker eviction, credential/token revocation, and blast-radius scoping",
      "Cross-layer forensic timeline reconstruction across WAF, reverse-proxy, Kubernetes, and database logs",
      "Artifact preservation, indicator-of-compromise (IoC) extraction, and persistence detection",
      "Formal technical & executive Root Cause Analysis (RCA) with concrete hardening steps",
    ],
    deliverables: [
      "Containment checklist & verified IoC blocklists",
      "Chronological forensic timeline & root-cause report",
      "Post-incident detection rules & remediation verification",
    ],
    pricingNote: "Custom / urgent quote — email saad@hypatian.io",
    pricingLink: "/contact?service=incident-response",
  },
];

export const PENTEST_METHODOLOGY_SUBHEADING =
  "SAST (LLM-driven code security scans) & DAST (live staging scan with a dynamic request/response framework)";

export const PENTEST_TIERS: PentestTier[] = [
  {
    id: "seed-mvp",
    tierLabel: "TIER 1",
    name: "Seed / MVP",
    price: "$1,500",
    priceUnit: "fixed",
    timeline: "3–5 business days",
    bullets: [
      "Up to 15k backend LOC",
      "Up to 75 API routes",
      "Up to 3 user roles",
      "Full source audit (SAST)",
      "Baseline live DAST",
      "Core OWASP Top 10",
      "2 fix re-tests included",
    ],
  },
  {
    id: "early-startup",
    tierLabel: "TIER 2",
    name: "Early Startup",
    price: "$2,500",
    priceUnit: "fixed",
    timeline: "1–2 weeks",
    featured: true,
    bullets: [
      "15k–50k backend LOC",
      "75–400 routes + WS",
      "Up to 6 user roles",
      "Full SAST + role DAST",
      "STRIDE, OWASP & CVEs",
      "Data-flow diagrams",
      "2 fix re-tests included",
    ],
  },
  {
    id: "growth-scale",
    tierLabel: "TIER 3",
    name: "Growth / Scale",
    price: "$7,500",
    priceUnit: "fixed",
    timeline: "2–3 weeks",
    bullets: [
      "50k–150k backend LOC",
      "400–1,000 routes + WS",
      "6+ roles & tenant ACLs",
      "Full SAST + live DAST",
      "Cloud, K8s & WAF audit",
      "Data-flow diagrams",
      "2 fix re-tests included",
    ],
  },
  {
    id: "enterprise",
    tierLabel: "TIER 4",
    name: "Enterprise",
    price: "$14k+",
    priceUnit: "custom",
    timeline: "3–5 weeks",
    bullets: [
      "150k+ backend LOC",
      "1,000+ routes & svc",
      "Custom RBAC & tenants",
      "Deep SAST + DAST + fuzz",
      "Full infra & CVE audit",
      "Multi-system diagrams",
      "2 fix re-tests included",
    ],
  },
];

export const UNIVERSAL_INCLUSIONS: InclusionItem[] = [
  {
    title: "Reproducible PoCs",
    detail: "File/line citations & HTTP/curl steps",
  },
  {
    title: "Code-Level Fixes",
    detail: "Targeted remediation patches",
  },
  {
    title: "Encrypted Delivery",
    detail: "Markdown + AES-256 encrypted PDF",
  },
  {
    title: "Isolated Staging Deploy",
    detail: "Containerized test target included",
  },
  {
    title: "Live Readout Call",
    detail: "60-min technical walkthrough",
  },
  {
    title: "2 Free Fix Re-Tests",
    detail: "Then $200 per subsequent re-test",
  },
];

export const ENGAGEMENT_WORKFLOW: WorkflowPhase[] = [
  {
    step: "01",
    title: "Scope & Isolated Staging",
    detail:
      "Confirm repo branch, backend LOC, route count, roles, and authorization rules. Stand up an isolated containerized staging instance with deterministic multi-role seed accounts.",
  },
  {
    step: "02",
    title: "White-Box SAST & STRIDE Audit",
    detail:
      "Map every route, internal API, WebSocket, and database query. Run exhaustive SAST across all six STRIDE domains, OWASP Top 10 / API Top 10, and dependency CVEs.",
  },
  {
    step: "03",
    title: "Live Staging DAST & Exploitation",
    detail:
      "Execute dynamic request/response testing against live staging to confirm BOLA/IDOR, auth bypass, rate-limit collapse, and multi-stage exploit chains with reproducible PoCs.",
  },
  {
    step: "04",
    title: "Encrypted Delivery & Fix Re-Tests",
    detail:
      "Deliver Markdown + AES-256 encrypted PDF reports (key sent out-of-band), run a 60-minute technical readout, and verify your patched commits with 2 free fix re-test rounds.",
  },
];

export interface ExperienceChapter {
  title: string;
  context: string;
  description: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export const FOUNDER_PROFILE = {
  name: "Saad Rana",
  role: "Lead Security Architect / Founder",
  location: "Charlotte, North Carolina",
  linkedinUrl: "https://www.linkedin.com/in/saadrana219",
  awsBlogUrl: "https://aws.amazon.com/blogs/opensource/author/ransaad/",
  intro:
    "I started in penetration testing and incident response over a decade ago, and have spent the years since building security systems, detection pipelines, and edge defenses across consumer apps, retail, and Amazon.",
  story: [
    "My background spans both breaking applications and running the infrastructure that defends them. Early in my career, I worked in security consulting and CERT incident response — running network and web penetration tests, investigating breaches, and handling digital forensics.",
    "From there I moved into product and cloud security engineering across high-traffic consumer platforms and enterprise web services, building containerized SIEM pipelines, automating vulnerability scanning in CI/CD, and managing incident response and forensics.",
    "At Amazon and AWS, I worked across Devices, Prime Video & Studios Security, AWS Security Detective Tooling, Consumer Payments, and Prime Video Network Edge — focusing on IDOR mitigation, network posture monitoring, DDoS and WAF engineering, and large-scale threat detection.",
    "Today I lead security architecture across a portfolio of US retail brands and run Hypatian Systems LLC, bringing that same practical, engineering-first approach to client audits, penetration tests, and defensive architecture.",
  ],
  chapters: [
    {
      title: "Retail & Multi-Brand Security Architecture",
      context: "Current Focus",
      description:
        "Overseeing application, cloud, and edge security architecture across a portfolio of US retail e-commerce brands.",
    },
    {
      title: "Amazon & AWS Security Engineering",
      context: "Edge, Payments, Cloud & Devices",
      description:
        "Worked on multi-CDN WAF and DDoS protections at Prime Video Network Edge, IDOR mitigation across Amazon Payments, network posture monitoring in AWS Security Detective Tooling, and threat detection & incident response across Prime Video and Amazon Devices.",
    },
    {
      title: "Consumer Platforms & Early Pentesting / CERT",
      context: "Foundation",
      description:
        "Built incident response, macOS/cloud forensics, PCI/GDPR technical controls, and Kubernetes SIEM pipelines for consumer mobile and web platforms after starting out in enterprise penetration testing and CERT incident response.",
    },
  ] as ExperienceChapter[],
  domains: [
    "Application Security & IDOR Mitigation",
    "White-Box SAST & Live Staging DAST",
    "WAF & DDoS Engineering (Coraza v3, AWS WAF, Cloudflare)",
    "Kubernetes, RBAC & Container Security",
    "SIEM & Security Telemetry (OpenSearch / Elasticsearch)",
    "Incident Response & Digital Forensics",
  ],
  education: [
    {
      school: "Georgia Institute of Technology",
      degree: "M.S. in Cybersecurity",
      period: "2024 – 2026",
    },
    {
      school: "Rochester Institute of Technology (RIT)",
      degree: "B.S. in Computing Security",
      period: "2013 – 2017",
    },
  ] as EducationItem[],
  credentials: [
    {
      title: "AWS Certified Security – Specialty",
      detail: "Certificate No. 2SM7B09KKM4EQGS8",
    },
    {
      title: "U.S. Patent No. 12,238,119 (Granted 2025)",
      detail: "\"Determining Threats from Anomalous Events Based on Artificial Intelligence Models\" — co-inventor on AI-based anomaly threat detection from service telemetry.",
      url: "https://ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12238119",
    },
    {
      title: "AWS re:Invent & Open Source",
      detail: "Instructor for observability workshops at AWS re:Invent 2019; contributor to CoreOS Vault Operator and Open Distro for Elasticsearch (OpenSearch), with articles on the AWS Open Source Blog.",
    },
  ],
};
