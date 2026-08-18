export const profile = {
  name: "Saad Ahmed",
  role: "Software Engineer",
  focus: "Full-Stack Systems & Applied AI",
  tagline:
    "I build systems where agents reason, retrieve, and act — from RAG pipelines to production-grade full-stack applications.",
  location: "Karachi, Pakistan",
  email: "saysaad04@gmail.com",
  phone: "+92-318-3890619",
  linkedin: "https://www.linkedin.com/in/saad-ahmed-493669231",
  github: "https://github.com/projectsgigs35-cyber",
  education: [
    {
      school: "FAST NUCES, Karachi",
      degree: "BS Software Engineering",
      cgpa: "3.22",
      years: "2022 — 2026",
    },
    {
      school: "NED University of Engineering & Technology, Karachi",
      degree: "MS Data Science",
      cgpa: null,
      years: "2026 — 2028",
    },
  ],
  summary:
    "Fresh Software Engineering graduate from FAST-NUCES with hands-on experience across full-stack development, generative AI, and computer vision. I've spent the last two years shipping systems that combine retrieval-augmented generation, multi-agent orchestration, and the Model Context Protocol with production web stacks — React, Node.js, FastAPI — designing for correctness under real constraints, not just demos.",
};

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript", "SQL", "C", "HTML/CSS"],
  },
  {
    label: "AI / Generative Systems",
    items: [
      "RAG Pipelines",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "Vector Embeddings",
      "Model Context Protocol",
      "LangChain",
    ],
  },
  {
    label: "Computer Vision",
    items: ["YOLOv8", "YOLOv11", "RF-DETR", "Faster R-CNN", "SIFT"],
  },
  {
    label: "Frameworks & Runtime",
    items: ["React.js", "React Native", "Node.js", "FastAPI", "Express.js", ".NET"],
  },
  {
    label: "Data & Platforms",
    items: ["MongoDB", "MySQL", "SQLite", "Google Cloud", "Power Platform"],
  },
  {
    label: "Tooling",
    items: ["Git / GitHub", "Postman", "VS Code", "JWT / OAuth", "Docker-ready workflows"],
  },
];

// order = display order on the page (most significant first)
export const projects = [
  {
    id: "smart-msme",
    name: "Smart MSME Credit Navigator",
    tag: "FASTAPI · MONGODB · HACKATHON",
    description:
      "Hackathon-built credit assessment platform for Pakistani micro and small businesses. I owned the backend end-to-end: async MongoDB Atlas integration via Motor, JWT authentication with bcrypt hashing, OCR-based document ingestion with pytesseract, and CSV/Excel financial statement parsing — plus wiring the React frontend to real endpoints through a centralized API layer.",
    highlights: [
      "Built the FastAPI backend from scratch on a dedicated branch, shipped via PR review",
      "Async MongoDB Atlas data layer using Motor for non-blocking I/O",
      "OCR pipeline (pytesseract) + spreadsheet parsing for financial document intake",
      "JWT auth with python-jose and bcrypt password hashing",
    ],
    stack: ["FastAPI", "MongoDB Atlas", "Motor", "Python", "JWT", "OCR", "React"],
    github: "https://github.com/marjan-ahmed/smart-msme-credit-navigator",
    team: "with Marjan Ahmed & Sufyan",
  },
  {
    id: "smartdoc-ai",
    name: "SmartDoc AI",
    tag: "RAG · MULTI-AGENT · LOCAL-FIRST",
    description:
      "A fully local, zero-cost AI document assistant. Upload PDFs and query them through a retrieval-augmented pipeline running entirely on-device via Ollama — no API costs, no data leaving the machine.",
    highlights: [
      "RAG pipeline: document chunking, vector embeddings, cosine-similarity retrieval",
      "Multi-agent architecture with Model Context Protocol (MCP) via JSON-RPC",
      "Plugin-based tool execution system for extensible agent capabilities",
      "Runs fully offline on local hardware — built for zero infrastructure cost",
    ],
    stack: ["React.js", "Node.js", "FastAPI", "Ollama", "RAG", "MCP"],
    github: "https://github.com/projectsgigs35-cyber/smartdoc-ai",
    team: null,
  },
  {
    id: "multi-agent-platform",
    name: "Intelligent Multi-Agent AI Assistant Platform",
    tag: "ORCHESTRATION · WEBSOCKET · RAG",
    description:
      "A full-stack AI assistant coordinating specialized agents — Orchestrator, Research, Coding, and Data Analysis — with real-time response streaming and RAG-powered knowledge retrieval.",
    highlights: [
      "Orchestrator pattern routing tasks across four specialized agents",
      "WebSocket-based real-time streaming for live agent responses",
      "MCP servers + dynamic plugins for web search, files, DB access, and code execution",
      "ChromaDB-backed retrieval layer for grounded agent knowledge",
    ],
    stack: ["React.js", "Node.js", "Python", "LangChain", "ChromaDB", "WebSocket", "MCP"],
    github: "https://github.com/projectsgigs35-cyber/ai-platform",
    team: null,
  },
  {
    id: "dental-vision-ai",
    name: "Dental Vision AI",
    tag: "COMPUTER VISION · HEALTHTECH",
    description:
      "AI-powered diagnostic portal that detects dental disease from OPG radiographs and intraoral images, generating annotated, physician-ready PDF reports.",
    highlights: [
      "Roboflow 3.0 object detection model — 79.4% mAP@50",
      "RF-DETR instance segmentation — 81.4% precision",
      "Secure auth, patient management, and AI-generated annotated PDF reports",
    ],
    stack: ["Python", "YOLOv8", "RF-DETR", "React.js", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/projectsgigs35-cyber/dental-ai-fyp",
    team: null,
  },
  {
    id: "apna-khata",
    name: "Apna Khata",
    tag: "REACT NATIVE · MOBILE · FINTECH-ADJACENT",
    description:
      "A full-stack shop management app for small business owners across Pakistan — tracking sales, expenses, inventory, and khata (credit/debit ledger) in real time.",
    highlights: [
      "Inventory-linked sales with automatic stock deduction and low-stock alerts",
      "Responsive layouts across mobile, tablet, and desktop with theme switching",
      "Role-based data isolation — each shop owner sees only their own records",
      "Performance-tuned with React.memo, useCallback, and useMemo",
    ],
    stack: ["React Native", "Expo", "Node.js", "Express.js", "SQLite", "JWT"],
    github: "https://github.com/projectsgigs35-cyber/apna-khata",
    team: null,
  },
  {
    id: "airline-reengineering",
    name: "Airline Reservation System Re-Engineering",
    tag: "SOFTWARE RE-ENGINEERING · MVC",
    description:
      "Re-engineered a legacy PHP/MySQL airline reservation system using reverse-engineering techniques and the SCORE/RM model, transforming a monolith into a layered, maintainable architecture.",
    highlights: [
      "Monolith split into Presentation, Controller, Service, and Data Access layers",
      "Security hardening: password hashing, input validation, prepared statements",
      "Preserved the existing database schema through the migration",
    ],
    stack: ["PHP", "MySQL", "Reverse Engineering", "SCORE/RM", "Refactoring"],
    github: "https://github.com/projectsgigs35-cyber/sre_project-Airline-Reservation-System-",
    team: null,
  },

];

export const experience = [
  {
    role: "Teaching Assistant — Applied Human-Computer Interaction",
    org: "FAST NUCES",
    location: "Onsite",
    period: "Jan 2026 — May 2026",
    points: [
      "Facilitated student learning by addressing coursework difficulties",
      "Assessed assignments and delivered actionable feedback",
    ],
  },
  {
    role: "Data Engineer & Developer — Intern",
    org: "Bank Makramah Limited",
    location: "Onsite",
    period: "Oct 2025 — Jan 2026",
    points: [
      "Built reporting workflows on IBM Cognos and data-fetching procedures on Sybase",
      "Contributed to the Account Opening feature",
    ],
  },
  {
    role: "Teaching Assistant — Operations Research",
    org: "FAST NUCES",
    location: "Onsite",
    period: "Sept 2025 — Dec 2025",
    points: [
      "Facilitated student learning by addressing coursework difficulties",
      "Assessed assignments and delivered actionable feedback",
    ],
  },
  {
    role: "Java Intern",
    org: "Sync Interns",
    location: "Remote",
    period: "Nov 2023 — Dec 2023",
    points: [
      "Completed Java development tasks focused on object-oriented programming",
      "Gained hands-on experience in a professional remote engineering workflow",
    ],
  },
];

export const certifications = [
  {
    name: "Introduction to Generative AI",
    issuer: "Google Cloud Skills Boost",
    year: "2026",
  },
  {
    name: "Multimodal Retrieval-Augmented Generation (RAG) using the Gemini API",
    issuer: "Google Cloud Skills Boost",
    year: "2026",
  },
];
