export const projectDetails = {
      rag: {
        tag: "01 / AI & LLM ENGINEERING",
        title: "RAG-Based Document Chatbot",
        stack: "Hugging Face FLAN-T5 • FastAPI • Python • ChromaDB • PyPDF",
        bullets: [
          "Engineered a Retrieval-Augmented Generation (RAG) chatbot using Hugging Face FLAN-T5 and FastAPI to answer questions from uploaded PDF documents.",
          "Implemented semantic search using BAAI/bge-small-en-v1.5 embeddings with persistent ChromaDB storage, retrieving up to 4 relevant chunks using cosine similarity and a 0.35 similarity threshold.",
          "Developed a PDF processing pipeline using PyPDF with 700-character chunks and 150-character overlap for grounded answer generation.",
          "Built REST APIs for PDF uploading, document indexing, PDF listing, and context-aware Q&A with source document tracking."
        ]
      },
      nexora: {
        tag: "02 / FULL STACK WEB APP",
        title: "Nexora",
        stack: "Next.js App Router • Tailwind CSS • MongoDB • NextAuth.js",
        bullets: [
          "Engineered a full-stack web application using Next.js App Router with combined client-side and server-side rendering.",
          "Implemented secure authentication with NextAuth.js and Google OAuth, including protected routes.",
          "Built MongoDB-backed CRUD functionality for dynamic, data-driven content management.",
          "Managed global client state with React Context API."
        ]
      },
      corporate: {
        tag: "03 / INTERNAL PLATFORM",
        title: "Corporate Classified",
        stack: "React.js • Tailwind CSS • Firebase • React Router",
        bullets: [
          "Developed an internal employee networking platform to improve collaboration, communication, and knowledge sharing across teams.",
          "Implemented authentication and protected routes for secure, role-based access control.",
          "Built a scalable, component-driven React.js architecture using Context API for global state management.",
          "Used React Router for seamless navigation and improved user experience."
        ]
      },
      cryptorin: {
        tag: "04 / GITHUB SPOTLIGHT",
        title: "CryptoRin",
        stack: "Crypto Screener App • github.com/Surajnairx",
        bullets: [
          "Featured active project highlighted on Suraj Nair's GitHub profile (88 public repositories).",
          "Built as a focused crypto screener application to explore market data and interactive frontend workflows."
        ]
      }
    };
