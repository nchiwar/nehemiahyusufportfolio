import proptiImage from "@/assets/images/propti.jpg";
import iwcImage from "@/assets/images/iwc.jpg";
import ckdImage from "@/assets/images/ckd.png";

export const SITE_CONFIG = {
  name: "Nehemiah Yusuf",
  role: "Team Lead & Applied AI Product Engineer",
  shortRole: "React Native · React / Next.js · Python / FastAPI",
  location: "Nigeria (WAT / UTC+1) · Working Globally",
  email: "nehechiwar@gmail.com",
  github: "https://github.com/nchiwar",
  linkedin: "https://linkedin.com/in/nehemiah-yusuf",
  url: "https://nehemiahyusuf.vercel.app",
  cvPath: "/Nehemiah_Yusuf_CV.pdf", // Place your CV PDF in /public/ with this filename
};

export interface CorePillar {
  index: string;
  title: string;
  description: string;
  highlights: string[];
}

export const CORE_PILLARS: CorePillar[] = [
  {
    index: "01",
    title: "Cross-Platform Product Engineering",
    description:
      "Shipping production web and mobile platforms end-to-end—from design systems and state architecture to resilient API integrations and store releases.",
    highlights: ["React Native & Flutter", "React / Next.js & TypeScript", "End-to-End Platform Delivery"],
  },
  {
    index: "02",
    title: "Applied AI & Computer Vision",
    description:
      "Turning machine learning ensembles and custom computer vision models into low-latency, deployable inference APIs and clinician- or operator-ready systems.",
    highlights: ["FastAPI ML Inference", "Ensemble & CV Pipelines", "Headless & Edge Monitoring"],
  },
  {
    index: "03",
    title: "Technical Leadership & Security",
    description:
      "Leading engineering delivery across multi-surface platforms, owning V2 migrations, enforcing financial compliance flows, and hardening application security.",
    highlights: ["Team & Sprint Leadership", "Fintech Compliance & Auth", "Security-First Architecture"],
  },
];

export type ProjectTier = "flagship" | "ai";

export interface CaseStudyProject {
  slug: string;
  index: string;
  tier: ProjectTier;
  title: string;
  tagline: string;
  category: string;
  role: string;
  timeline: string;
  featuredOnHome: boolean;
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  accentType: "product" | "ai";
  stack: string[];
  metrics: { label: string; value: string }[];
  summary: string;
  overview: string;
  problem: string;
  architecture: {
    summary: string;
    layers: { name: string; detail: string }[];
  };
  engineeringDecisions: string[];
  outcome: string[];
}

export const CASE_STUDY_PROJECTS: CaseStudyProject[] = [
  {
    slug: "proptibaank",
    index: "01",
    tier: "flagship",
    title: "ProptiBaank",
    tagline: "Multi-surface real estate & transport investment platform across mobile, web, and operations portals.",
    category: "Web & Mobile Fintech Platform",
    role: "Team Lead & Mobile/Web Engineer",
    timeline: "Dec 2025 – Present",
    featuredOnHome: true,
    liveUrl: "https://proptibaank.com",
    image: proptiImage,
    accentType: "product",
    stack: ["React Native", "React", "TypeScript", "REST APIs", "Google Play Release", "Role-Based Dashboards"],
    metrics: [
      { label: "Surfaces", value: "Mobile + 4 Web Portals" },
      { label: "Role", value: "Technical Team Lead" },
      { label: "Milestone", value: "V2 Migration & Play Store" },
    ],
    summary:
      "Led cross-platform engineering and V2 backend migrations across ProptiBaank's investor mobile app, web platform, admin portal, credit officer, and customer care dashboards.",
    overview:
      "ProptiBaank operates a real estate and transport investment ecosystem serving everyday investors alongside internal credit, compliance, and support teams. Originally brought on to engineer the mobile experience and full-stack features, I stepped into the Technical Team Lead role to coordinate engineering execution across all web and mobile surfaces.",
    problem:
      "Rapid product expansion created friction between V1 legacy endpoints, fragmented role dashboards, and strict financial verification requirements. The team needed a cohesive V2 migration plan, predictable mobile release pipelines, and tighter alignment between frontend, mobile, and backend contracts.",
    architecture: {
      summary:
        "A unified multi-client architecture connecting a native-prebuild React Native investor app and modular React web portals to a versioned V2 API core.",
      layers: [
        {
          name: "Mobile Client (React Native)",
          detail:
            "Production Android build shipped via Google Play Store with structured navigation, investment workflows, wallet tracking, and identity verification screens.",
        },
        {
          name: "Multi-Role Web Ecosystem",
          detail:
            "Dedicated React dashboards for Investors, Operations Admins, Credit Officers, and Customer Care—enforcing strict role boundaries and audit visibility.",
        },
        {
          name: "V2 API Integration & QA",
          detail:
            "Standardized request contracts, token/session handling, end-to-end staging validation, and structured PR review checklists across the engineering team.",
        },
      ],
    },
    engineeringDecisions: [
      "Adopted React Native native prebuild workflows over managed sandbox runners to maintain full control over native modules, build stability, and Play Store signing.",
      "Coordinated phased V2 endpoint rollouts alongside backward-safe UI adapters so active customer operations experienced zero downtime during platform upgrades.",
      "Hardened KYC, onboarding, and financial verification flows with deterministic form validation, clear error recovery states, and strict role-scoped access.",
      "Instituted structured sprint reporting, PR review standards, and technical hiring evaluations to raise engineering velocity across the frontend team.",
    ],
    outcome: [
      "Successfully shipped the ProptiBaank mobile application to the Google Play Store and completed core platform backlog stabilization.",
      "Promoted to Technical Team Lead (Nov 2026), overseeing multi-portal V2 integration and developer delivery.",
      "Reduced cross-surface integration regressions through shared API verification checklists and paired end-to-end testing.",
    ],
  },
  {
    slug: "iwc-exchange",
    index: "02",
    tier: "flagship",
    title: "IWC Exchange",
    tagline: "Cross-platform cryptocurrency and digital asset fintech exchange engineered for secure transactions.",
    category: "Web & Mobile Fintech Platform",
    role: "Full-Stack & Mobile Engineer",
    timeline: "2025 – 2026",
    featuredOnHome: true,
    liveUrl: "https://iwcexchange.com",
    image: iwcImage,
    accentType: "product",
    stack: ["Flutter", "React", "FastAPI", "PostgreSQL", "JWT / Auth Security", "REST Architecture"],
    metrics: [
      { label: "Clients", value: "Flutter Mobile + React Web" },
      { label: "Core API", value: "FastAPI + PostgreSQL" },
      { label: "Domain", value: "Digital Asset Fintech" },
    ],
    summary:
      "Architected and delivered the cross-platform mobile experience, React web frontend, and FastAPI/PostgreSQL transaction & authentication backbone for a fintech exchange.",
    overview:
      "IWC Exchange provides fast digital asset trading and settlement for retail users across web and mobile. I contributed across the full vertical stack—designing transactional user flows in Flutter and React while building reliable authentication and ledger-backed API endpoints in FastAPI and PostgreSQL.",
    problem:
      "Digital asset exchanges fail when transaction state drifts between client views and database ledgers, or when authentication flows leave room for replay and race-condition vulnerabilities. The platform needed deterministic transaction recording paired with crisp, confidence-inspiring UX.",
    architecture: {
      summary:
        "Decoupled client surfaces backed by an asynchronous Python FastAPI service layer and ACID-compliant PostgreSQL persistence.",
      layers: [
        {
          name: "Cross-Platform Clients",
          detail:
            "Flutter mobile application and React web frontend sharing consistent exchange flows, live order feedback, and responsive account management.",
        },
        {
          name: "FastAPI Service Layer",
          detail:
            "Pydantic-validated request schemas, structured authentication middleware, and explicit state transitions for deposits, swaps, and withdrawals.",
        },
        {
          name: "PostgreSQL Transaction Ledger",
          detail:
            "Relational schema modeling user balances, audit trails, and atomic database transactions to guarantee ledger consistency.",
        },
      ],
    },
    engineeringDecisions: [
      "Used atomic database transactions and idempotent request guards in PostgreSQL/FastAPI to eliminate double-spend and race conditions during concurrent balance updates.",
      "Separated authentication token lifecycle management from transactional endpoints with strict payload validation via Pydantic models.",
      "Engineered responsive client state reconciliation so users always see accurate settlement statuses even under intermittent mobile network conditions.",
    ],
    outcome: [
      "Delivered a cohesive multi-platform fintech experience spanning Flutter mobile, React web, and a scalable FastAPI backend.",
      "Established clean relational ledger integrity and predictable API latency under concurrent user workflows.",
    ],
  },
  {
    slug: "ckd-clinical-ai",
    index: "03",
    tier: "ai",
    title: "CKD Clinical AI Suite",
    tagline: "Stacking ensemble machine learning diagnostic system for Chronic Kidney Disease risk prediction.",
    category: "Applied AI · Clinical ML",
    role: "ML & Full-Stack Engineer",
    timeline: "2026",
    featuredOnHome: true,
    liveUrl: "https://ckdclinicalaisuite.vercel.app/",
    image: ckdImage,
    accentType: "ai",
    stack: ["Python", "Scikit-Learn", "XGBoost", "imblearn", "FastAPI", "React"],
    metrics: [
      { label: "Architecture", value: "Stacking Ensemble" },
      { label: "Inference API", value: "FastAPI Microservice" },
      { label: "UI Surface", value: "Clinical React Suite" },
    ],
    summary:
      "Production-deployed clinical decision-support suite pairing a multi-model stacking ensemble (Random Forest, XGBoost, SVM, Logistic Regression) with a FastAPI inference service and React UI.",
    overview:
      "Chronic Kidney Disease frequently progresses without early symptoms, making multi-marker clinical screening essential. The CKD Clinical AI Suite bridges trained diagnostic models and real-world usability by wrapping an ensemble ML pipeline in a fast, clinician-friendly web application.",
    problem:
      "Medical tabular datasets suffer from class imbalance, missing biomarker readings, and poor interpretability when models remain locked inside Jupyter notebooks. To be useful, predictions required balanced recall on high-risk cases, strict input validation, and sub-second web inference.",
    architecture: {
      summary:
        "Serialized scikit-learn/imblearn stacking pipeline served behind a typed FastAPI REST endpoint and consumed by a React clinical assessment interface.",
      layers: [
        {
          name: "Ensemble Modeling Pipeline",
          detail:
            "Combines Random Forest, XGBoost, and Support Vector Machine base learners with a Logistic Regression meta-classifier, utilizing imblearn preprocessing to counter class imbalance.",
        },
        {
          name: "FastAPI Inference Service",
          detail:
            "Loads pre-fitted preprocessing and stacking artifacts at startup, validating physiological biomarker ranges via Pydantic before returning risk classifications and confidence probabilities.",
        },
        {
          name: "React Clinical Frontend",
          detail:
            "Clean diagnostic intake interface presenting structured biomarker inputs, instant risk outputs, and clear clinical decision-support framing.",
        },
      ],
    },
    engineeringDecisions: [
      "Encapsulated all imputation, scaling, and resampling steps inside a single unified pipeline to prevent training/inference skew and data leakage.",
      "Selected a stacking ensemble over a single tree classifier to balance non-linear biomarker interactions with calibrated probability outputs from the Logistic Regression meta-learner.",
      "Decoupled model serving into FastAPI so model artifacts can be retrained and swapped independently without touching frontend deployment code.",
    ],
    outcome: [
      "Deployed live end-to-end clinical inference suite at ckdclinicalaisuite.vercel.app with low-latency ensemble predictions.",
      "Demonstrated production ML engineering discipline from imbalance-aware training to typed API serving.",
    ],
  },
  {
    slug: "ai-security-theft-detector",
    index: "04",
    tier: "ai",
    title: "AI Security Theft Detector",
    tagline: "Headless real-time computer vision object-detection pipeline engineered for automated perimeter security monitoring.",
    category: "Applied AI · Computer Vision",
    role: "AI Systems Architect & Backend Engineer",
    timeline: "2026",
    featuredOnHome: true,
    accentType: "ai",
    stack: ["Python", "Computer Vision", "Object Detection", "FastAPI", "Edge / CCTV Streams", "Webhook Alerts"],
    metrics: [
      { label: "Pipeline", value: "Live RTSP Frame Inference" },
      { label: "Architecture", value: "Headless CV + FastAPI" },
      { label: "Output", value: "Automated Alert Dispatch" },
    ],
    summary:
      "Headless computer vision monitoring pipeline ingesting live CCTV streams, executing custom object-detection inference, and dispatching real-time security event alerts via FastAPI.",
    overview:
      "Manual monitoring of multi-camera CCTV feeds suffers from operator fatigue and missed incidents. This system runs as a headless computer vision service that continuously inspects camera streams, identifies unauthorized intrusion or theft indicators, and dispatches structured alerts automatically—presented around pipeline architecture without exposing private client environments.",
    problem:
      "Running continuous video inference reliably requires balancing frame throughput, false-positive suppression under shifting lighting conditions, and immediate alert delivery without saturating local compute or bandwidth.",
    architecture: {
      summary:
        "A decoupled edge-ingestion and inference worker feeding structured detection payloads into a lightweight FastAPI event and notification service.",
      layers: [
        {
          name: "Video Ingestion & Frame Sampling",
          detail:
            "Captures live RTSP/CCTV streams with adaptive frame throttling and zone-of-interest cropping to focus compute strictly on monitored perimeters.",
        },
        {
          name: "Object-Detection Inference Worker",
          detail:
            "Custom-tuned computer vision detector running confidence-thresholded classification with multi-frame persistence checks to suppress transient noise.",
        },
        {
          name: "Headless FastAPI Event & Alert Service",
          detail:
            "Logs timestamped detection metadata and cropped evidence frames, dispatching instant structured webhook/notification payloads to external security channels.",
        },
      ],
    },
    engineeringDecisions: [
      "Implemented temporal multi-frame confirmation thresholds instead of single-frame triggers, sharply reducing false alarms from shadows or brief occlusions.",
      "Kept the pipeline strictly headless and decoupled—isolating heavy inference workers from the FastAPI alerting service for predictable memory usage on edge hardware.",
      "Designed privacy-aware event retention by storing only structured detection logs and cropped trigger frames rather than streaming continuous raw video.",
    ],
    outcome: [
      "Delivered a modular, client-adaptable edge AI security pipeline capable of running across multiple camera zones without frontend overhead.",
      "Validated low-latency detection-to-alert reliability suitable for commercial perimeter monitoring.",
    ],
  },
  {
    slug: "cowpea-disease-detection",
    index: "05",
    tier: "ai",
    title: "Cowpea Crop Disease Detection AI",
    tagline: "Custom-trained computer vision model for early leaf-stage identification of agricultural crop diseases.",
    category: "Applied AI · AgriTech Vision",
    role: "Computer Vision & ML Engineer",
    timeline: "2026",
    featuredOnHome: false,
    accentType: "ai",
    stack: ["Python", "PyTorch / Deep Learning", "Computer Vision", "Data Augmentation", "FastAPI"],
    metrics: [
      { label: "Domain", value: "Agricultural Diagnostics" },
      { label: "Task", value: "Multi-Class Leaf Vision" },
      { label: "Focus", value: "Field-Condition Robustness" },
    ],
    summary:
      "Custom-trained deep learning vision classifier engineered to detect and differentiate cowpea leaf diseases directly from field-captured imagery.",
    overview:
      "Cowpea is a vital staple and protein crop across West Africa, yet fungal, bacterial, and viral leaf infections routinely cause severe yield losses when misdiagnosed in the field. This project delivers a custom-trained computer vision model built to identify leaf disease signatures early and accurately.",
    problem:
      "Agricultural imagery collected in real farms contains inconsistent lighting, soil clutter, variable camera angles, and visually overlapping leaf lesions—causing naive image classifiers trained on studio photos to fail in field conditions.",
    architecture: {
      summary:
        "Transfer-learned convolutional vision backbone paired with domain-specific augmentation pipelines and a lightweight inference wrapper.",
      layers: [
        {
          name: "Dataset Curation & Augmentation",
          detail:
            "Normalized field leaf imagery with rotation, brightness/contrast jitter, random cropping, and class-balanced sampling to handle real-world farm lighting.",
        },
        {
          name: "Vision Classification Backbone",
          detail:
            "Fine-tuned deep CNN architecture optimized for subtle lesion texture and color-shift discrimination across healthy and diseased classes.",
        },
        {
          name: "Deployable Inference Interface",
          detail:
            "Packaged model weights behind a clean prediction pipeline returning top disease classes and confidence scores ready for mobile or web integration.",
        },
      ],
    },
    engineeringDecisions: [
      "Prioritized aggressive photometric and geometric augmentation during training to improve generalization across varying smartphone cameras and sunlight angles.",
      "Evaluated per-class precision, recall, and confusion matrices—not just headline accuracy—to catch visually similar disease classes early.",
      "Kept model footprint compact enough for practical REST API serving and low-bandwidth agricultural advisory workflows.",
    ],
    outcome: [
      "Delivered a robust domain-specific crop vision classifier tailored to West African cowpea agriculture.",
      "Created a reusable AgriTech ML template ready to connect to mobile field-inspection tools.",
    ],
  },
];

export interface ClientPlatform {
  name: string;
  url: string;
  domain: string;
  summary: string;
  tag: string;
}

export const CLIENT_PLATFORMS: ClientPlatform[] = [
  {
    name: "Thawigs Multiconcept",
    url: "https://thawigsmulticoncept.com",
    domain: "thawigsmulticoncept.com",
    summary: "Full-stack loan management platform",
    tag: "Fintech / Operations",
  },
  {
    name: "Waboke Global Services",
    url: "https://wabokeglobalservices.com.ng",
    domain: "wabokeglobalservices.com.ng",
    summary: "Farm operations & inventory web platform",
    tag: "AgriTech / ERP",
  },
  {
    name: "Logik Tech Consult",
    url: "https://logiktechconsult.com",
    domain: "logiktechconsult.com",
    summary: "Technology & digital skills training platform",
    tag: "EdTech / Corporate",
  },
  {
    name: "Tectum Advisory",
    url: "https://tectumadvisory.com",
    domain: "tectumadvisory.com",
    summary: "Corporate advisory web platform",
    tag: "Advisory",
  },
  {
    name: "Uwehh Integrated",
    url: "https://uwehhintegrated.com",
    domain: "uwehhintegrated.com",
    summary: "Civil engineering construction & training platform",
    tag: "Engineering",
  },
  {
    name: "VWSPD",
    url: "https://vwspd.com",
    domain: "vwspd.com",
    summary: "School of Protocol institutional web platform",
    tag: "Institutional",
  },
  {
    name: "Resonat SPEI",
    url: "https://resonatspei.org",
    domain: "resonatspei.org",
    summary: "Non-profit outreach & training platform",
    tag: "Non-Profit",
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  subRoles?: { title: string; period: string }[];
  summary: string;
  highlights: string[];
  type: "work" | "education";
}

export const CAREER_TIMELINE: ExperienceItem[] = [
  {
    period: "Dec 2025 – Present",
    role: "Technical Team Lead & Mobile/Full-Stack Engineer",
    organization: "ProptiBaank / VODERTECH",
    subRoles: [
      { title: "Team Lead", period: "Nov 2026 – Present" },
      { title: "Mobile & Full-Stack Developer", period: "Dec 2025 – Nov 2026" },
    ],
    summary:
      "Hired by VODERTECH and transitioned into ProptiBaank under shared executive leadership to ship the investor mobile app and lead multi-portal full-stack engineering.",
    highlights: [
      "Directing V2 backend integration across the Mobile App, Web App, Admin, Credit Officer, and Customer Care portals.",
      "Shipped the ProptiBaank Android application to Google Play Store using native React Native prebuild workflows.",
      "Leading technical hiring interviews, PR reviews, KPI tracking, and weekly engineering delivery across the dev team.",
    ],
    type: "work",
  },
  {
    period: "2025 – 2026",
    role: "Full-Stack & Mobile Engineer",
    organization: "IWC Exchange",
    summary:
      "Engineered core mobile, web, and transactional backend infrastructure for a cross-platform digital asset fintech exchange.",
    highlights: [
      "Built responsive exchange experiences across Flutter (mobile) and React (web).",
      "Designed FastAPI & PostgreSQL authentication, balance ledger, and atomic transaction endpoints.",
    ],
    type: "work",
  },
  {
    period: "Apr 2026 – Dec 2026",
    role: "Independent Full-Stack & AI Product Engineer",
    organization: "Independent Consulting",
    summary:
      "Partnered with advisory firms, fintech operators, agricultural businesses, and institutions to architect and deploy production web platforms and applied ML systems.",
    highlights: [
      "Shipped 7+ production client platforms spanning loan management, farm ERP, corporate advisory, and institutional portals.",
      "Built and deployed applied AI systems including the CKD Clinical AI Suite, AI Security Theft Detector, and Cowpea Disease Detection model.",
    ],
    type: "work",
  },
  {
    period: "Sep 2025 – Oct 2025",
    role: "Software Engineer",
    organization: "Afriment",
    summary:
      "Contributed to production web engineering, component architecture, and API integration under tight product delivery cycles.",
    highlights: [
      "Implemented responsive frontend features and integrated backend services for core product workflows.",
    ],
    type: "work",
  },
  {
    period: "Aug 2024 – Oct 2024",
    role: "Software & Systems Engineering Intern",
    organization: "NASCO Group",
    summary:
      "Supported enterprise software operations, internal systems troubleshooting, and technical infrastructure workflows within a major industrial conglomerate.",
    highlights: [
      "Gained hands-on exposure to enterprise IT operations, network reliability, and production systems support.",
    ],
    type: "work",
  },
  {
    period: "2022 – 2025",
    role: "B.Sc. Computer Science",
    organization: "Air Force Institute of Technology (AFIT), Kaduna",
    summary:
      "Focused on software engineering, algorithms, machine learning systems, and information security.",
    highlights: [
      "Built applied research and institutional engineering systems including algorithmic scheduling and clinical/agricultural ML models.",
    ],
    type: "education",
  },
];

export interface TechStackColumn {
  index: string;
  title: string;
  items: string[];
}

export const TECH_STACK: TechStackColumn[] = [
  {
    index: "01",
    title: "Mobile & Web",
    items: [
      "React Native (Native CLI)",
      "React & Next.js",
      "TypeScript",
      "Flutter",
      "Tailwind CSS",
      "Figma to Production UI",
    ],
  },
  {
    index: "02",
    title: "Backend & Data",
    items: [
      "Python & FastAPI",
      "Django & Node.js",
      "Laravel & PHP",
      "PostgreSQL & MySQL",
      "Supabase",
      "REST API Architecture",
    ],
  },
  {
    index: "03",
    title: "Applied AI & CV",
    items: [
      "Scikit-Learn & XGBoost",
      "Stacking Ensembles (imblearn)",
      "Computer Vision / Object Detection",
      "PyTorch & Deep Learning",
      "Headless Edge / CCTV AI",
      "FastAPI ML Model Serving",
    ],
  },
  {
    index: "04",
    title: "Infra & Security",
    items: [
      "Vercel, Render & Azure",
      "Linux VPS Deployment",
      "GitHub & CI/CD Workflows",
      "Auth, JWT & RBAC Systems",
      "Penetration Testing & Recon",
      "E2EE & Application Security",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyProject | undefined {
  return CASE_STUDY_PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentCaseStudies(slug: string) {
  const index = CASE_STUDY_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  const prev = CASE_STUDY_PROJECTS[(index - 1 + CASE_STUDY_PROJECTS.length) % CASE_STUDY_PROJECTS.length];
  const next = CASE_STUDY_PROJECTS[(index + 1) % CASE_STUDY_PROJECTS.length];
  return { prev, next };
}