export const MARQUEE_ITEMS = [
  "MERN STACK",
  "REACT.JS",
  "NEXT.JS",
  "NODE.JS",
  "FASTAPI",
  "RAG SYSTEMS",
  "CHROMADB",
  "MONGODB"
];

export const METRICS = [
  { id: "INDEX_01", cursor: "GITHUB REPOS", target: 88, decimals: 0, suffix: "+", label: "GitHub Public Repos", sub: "github.com/Surajnairx" },
  { id: "INDEX_02", cursor: "UI COMPONENTS", target: 20, decimals: 0, suffix: "+", label: "Reusable React Components", sub: "Cloud Counselage Internship" },
  { id: "INDEX_03", cursor: "ENTERPRISE IT", target: 1, decimals: 0, suffix: "+ Yr", label: "Enterprise IT Experience", sub: "Cognizant (SAP Basis & Security)" },
  { id: "INDEX_04", cursor: "ACADEMICS", target: 9.3, decimals: 1, suffix: "/10", label: "B.Sc. CS GPA", sub: "Christ College Pune (SPPU)" }
];

export const MERN_PILLARS = [
  { num: "01 / DATABASE", letter: "M", title: "MongoDB", cursor: "DATABASE", theme: "light", desc: "NoSQL document database storing data in flexible, JSON-like documents. Maps naturally to JavaScript objects for dynamic schemas, user profiles, feeds, and rapid full-stack iteration." },
  { num: "02 / FRAMEWORK", letter: "E", title: "Express.js", cursor: "BACKEND API", theme: "dark", desc: "Minimal, unopinionated Node.js web framework powering REST APIs, routing, authentication flows, and middleware pipelines for validation, error handling, and logging." },
  { num: "03 / FRONTEND", letter: "R", title: "React.js", cursor: "FRONTEND UI", theme: "orange", desc: "Component-driven UI library for building responsive, stateful single-page applications and interactive dashboards using Hooks, Context API, and scalable architecture." },
  { num: "04 / RUNTIME", letter: "N", title: "Node.js", cursor: "RUNTIME", theme: "light", desc: "Asynchronous, event-driven JavaScript runtime executing server-side business logic and handling concurrent I/O efficiently across modern web services." }
];

export const PROJECTS = [
  {
    id: "rag-chatbot",
    tag: "01 / AI & LLM ENGINEERING",
    title: "RAG-Based Document Chatbot",
    stackShort: "FASTAPI • HUGGING FACE • CHROMADB • PYPDF",
    stack: "Hugging Face FLAN-T5 • FastAPI • Python • ChromaDB • PyPDF",
    badgeClass: "bg-[#F5F5F3] text-[#111111]",
    details: [
      "Engineered a Retrieval-Augmented Generation (RAG) chatbot using Hugging Face FLAN-T5 and FastAPI to answer questions from uploaded PDF documents.",
      "Implemented semantic search using BAAI/bge-small-en-v1.5 embeddings with persistent ChromaDB storage, retrieving up to 4 relevant chunks using cosine similarity and a 0.35 similarity threshold.",
      "Developed a PDF processing pipeline using PyPDF with 700-character chunks and 150-character overlap, combining retrieved context with prompt-engineered queries for grounded answer generation.",
      "Built REST APIs for PDF uploading, document indexing, PDF listing, and context-aware question answering with source document tracking."
    ]
  },
  {
    id: "nexora",
    tag: "02 / FULL STACK",
    title: "Nexora",
    stackShort: "NEXT.JS • TAILWIND • MONGODB • NEXTAUTH.JS",
    stack: "Next.js App Router • Tailwind CSS • MongoDB • NextAuth.js",
    badgeClass: "bg-[#FF4D00] text-white",
    details: [
      "Full-stack web application built using Next.js App Router combining client-side and server-side rendering.",
      "Implemented secure authentication with NextAuth.js and Google OAuth, including protected routes.",
      "MongoDB-backed CRUD functionality for dynamic, data-driven content management.",
      "Context API for global state management."
    ]
  },
  {
    id: "corporate-classified",
    tag: "03 / FRONTEND PLATFORM",
    title: "Corporate Classified",
    stackShort: "REACT.JS • TAILWIND CSS • FIREBASE • RBAC",
    stack: "React.js • Tailwind CSS • Firebase • React Router • Context API",
    badgeClass: "bg-[#F5F5F3] text-[#111111]",
    details: [
      "Internal employee networking platform designed to improve collaboration, communication, and knowledge sharing across teams.",
      "Implemented authentication and protected routes for secure, role-based access control (RBAC).",
      "Built a scalable, component-driven React.js architecture using Context API for global state management.",
      "Used React Router for seamless navigation and improved user experience."
    ]
  },
  {
    id: "cryptorin",
    tag: "04 / WEB APP & SCREENER",
    title: "CryptoRin",
    stackShort: "CRYPTO SCREENER APP • GITHUB.COM/SURAJNAIRX",
    stack: "Crypto Screener App • Actively Featured on GitHub",
    badgeClass: "bg-[#111111] text-white",
    details: [
      "Featured active project showcased on github.com/Surajnairx.",
      "Built as a focused cryptocurrency screener interface for quick market filtering and tracking.",
      "Designed with a clean, responsive frontend workflow to make scanning market data fast and readable."
    ]
  }
];

export const PROJECTS_MAP = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
