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

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export const FOUNDER_PROFILE = {
  name: "Saad Rana",
  role: "Founder & Principal Penetration Testing Lead",
  location: "Charlotte, North Carolina",
  linkedinUrl: "https://www.linkedin.com/in/saadrana219",
  awsBlogUrl: "https://aws.amazon.com/blogs/opensource/author/ransaad/",
  summary:
    "Over a decade of hands-on security engineering, offensive penetration testing, cloud-scale cyber defense, and incident response across global retail, payments, streaming, IoT, and hyperscale cloud infrastructure. Every Hypatian Systems engagement is led directly by a principal practitioner — never handed off to junior analysts.",
  stats: [
    { label: "Security Experience", value: "10+ Years (2013–Present)" },
    { label: "Production Scale", value: "1.1M TPS Edge & 10,000+ AWS Accounts" },
    { label: "USPTO Patent (Pending)", value: "AI Anomaly Threat Detection" },
    { label: "AWS Security Specialist", value: "Cert # 2SM7B09KKM4EQGS8" },
  ],
  domains: [
    "Application & Payments Security (IDOR, SAST + DAST)",
    "Multi-CDN WAF & DDoS Engineering (Coraza v3, AWS WAF, Cloudflare)",
    "Kubernetes & Container Security (RBAC, Vault Operator, OpenSearch)",
    "Petabyte-Scale Security Data Lakes & SIEM",
    "Incident Response, Threat Hunting & Digital Forensics",
    "PCI Level 1, GDPR, COPPA & DMA Technical Controls",
  ],
  experience: [
    {
      company: "CSC Generation",
      role: "Principal Security Engineer",
      period: "Nov 2026 – Present",
      location: "Charlotte, NC",
      highlights: [
        "Single-threaded owner of security for a portfolio of US retail brands protecting over $1B in annual revenue.",
      ],
    },
    {
      company: "Amazon — Prime Video Network Edge",
      role: "Senior Security Engineer",
      period: "Jun 2026 – Nov 2026",
      location: "Denver, CO",
      highlights: [
        "Security lead for Prime Video's multi-CDN, cross-region Network Edge platform scaling to 1.1M TPS across CloudFront, ALBs, AWS WAF, and Shield Advanced.",
        "Built AI-native WAF rule testing and L7 DDoS protections (AWS WAF L7AMR) for sharded global streaming infrastructure.",
      ],
    },
    {
      company: "Amazon — Consumer Payments",
      role: "Senior Security Engineer",
      period: "Aug 2025 – May 2026",
      location: "Herndon, VA",
      highlights: [
        "Led security engineering and automation focused on comprehensive IDOR mitigation across Amazon GiftCard, AmazonPay, and foundational payments services.",
      ],
    },
    {
      company: "Amazon Web Services (AWS)",
      role: "Senior Security Engineer — AWS Security Detective Tooling",
      period: "Nov 2024 – Aug 2025",
      location: "Herndon, VA",
      highlights: [
        "Lead Security Engineer on Network Drift Defender across 34 AWS Regions, monitoring network security baselines for 2M+ public-facing hosts backing 320+ AWS services.",
        "Built petabyte-scale posture telemetry pipelines (Athena, Redshift, Neo4j) with automated ownership-graph alerting ticketing 8,300+ service teams within 1 hour of drift.",
      ],
    },
    {
      company: "Amazon — Payments Security Intelligence & Prime Video Security",
      role: "Senior Security Engineer & Security Engineer II",
      period: "Feb 2020 – Jun 2024",
      location: "Charlotte, NC",
      highlights: [
        "Engineered threat detection and PCI enclave Service Control Policies across 200+ AWS accounts, and led MGM Studios acquisition security integration across 400+ AWS accounts.",
        "Established centralized security baselining across 10,000+ Prime Video AWS accounts and 970 Elasticsearch/OpenSearch clusters; built OpenSearch SecurityCanary for CDK.",
        "Technical lead for Incident Response and Active Defense across 5,000+ AWS accounts; operated internal WAF (JA4 fingerprinting) mitigating 5,000 req/s bot floods.",
        "Co-inventor on USPTO pending patent for AI-based threat anomaly detection on petabyte-scale service telemetry.",
      ],
    },
    {
      company: "Amazon Devices (Ring)",
      role: "Security Operations Engineer II",
      period: "Oct 2018 – Feb 2020",
      location: "Santa Monica, CA",
      highlights: [
        "Lead SecOps Engineer for 560 backend services, Rancher-managed containers across 1,000+ EC2 instances, and 2,000+ AWS accounts.",
        "Implemented Cloudflare WAF protections against multi-million TPS credential-stuffing attacks on Ring OpenID auth and led CrowdStrike EDR incident response across 10M+ IoT devices.",
      ],
    },
    {
      company: "Tinder",
      role: "Security Engineer I",
      period: "Jun 2017 – Oct 2018",
      location: "Greater Los Angeles Area",
      highlights: [
        "Led Monitoring & Incident Response (MIR) and macOS/remote digital forensics (BlackLight, Macquisition, CarbonBlack) for enterprise and AWS infrastructure.",
        "Implemented technical controls for PCI Level 1 and GDPR compliance and deployed containerized ELK SIEM pipelines on Kubernetes over Amazon ECR.",
      ],
    },
    {
      company: "Glassdoor & Rochester Institute of Technology",
      role: "Security Operations Engineer & Computing Security Research Assistant",
      period: "Jan 2016 – Jan 2017",
      location: "San Francisco Bay Area & Rochester, NY",
      highlights: [
        "Automated BurpSuite vulnerability scanning in Jenkins CI/CD and served on Glassdoor's Blue Team during the annual NCC Group Red Team engagement.",
        "Conducted Computing Security research at RIT on the Extensible Vulnerability Framework (EVF) and breach incident response analysis.",
      ],
    },
    {
      company: "Tranchulas",
      role: "Information Security Analyst",
      period: "Jan 2013 – Aug 2015",
      location: "Islamabad, Pakistan",
      highlights: [
        "Executed network and system infrastructure audits and penetration tests for enterprise clients (Central Depository Company, Zong China Mobile, ICI Paints).",
        "Conducted global digital forensics, data recovery, and incident response as part of CERT Pakistan.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      school: "Georgia Institute of Technology",
      degree: "Master of Science (M.S.), Cybersecurity",
      period: "2024 – 2026",
    },
    {
      school: "Rochester Institute of Technology (RIT)",
      degree: "Bachelor of Science (B.S.), Computing Security",
      period: "2013 – 2017",
    },
  ] as EducationItem[],
  credentials: [
    {
      title: "Certified AWS Security Specialist",
      detail: "Certificate No. 2SM7B09KKM4EQGS8",
    },
    {
      title: "USPTO Patent (Pending)",
      detail: "\"Determining Threats from Anomalous Events Based on Artificial Intelligence Models\"",
    },
    {
      title: "AWS re:Invent 2019 Instructor & Published Author",
      detail: "Taught observability workshops at AWS re:Invent 2019 and published on the AWS Open Source Blog for Open Distro for Elasticsearch (OpenSearch).",
    },
    {
      title: "Open-Source Security Contributor",
      detail: "Contributor to CoreOS Vault Operator (Kubernetes) and Amazon Open Distro for Elasticsearch / OpenSearch.",
    },
  ],
};
