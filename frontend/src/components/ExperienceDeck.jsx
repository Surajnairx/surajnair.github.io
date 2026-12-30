import React from "react";

export default function ExperienceDeck() {
  return (
    <section id="experience" className="bg-[#F5F5F3] border-b border-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
        <div className="border-b border-[#111111] pb-6 mb-14">
          <div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 04. EXPERIENCE, SKILLS &amp; EDUCATION</div>
          <h2 className="font-monolith text-3xl sm:text-5xl uppercase">4-Stage Execution Deck.</h2>
        </div>

        <div id="stack-deck" className="space-y-8 pb-12">
          <div className="stack-card border-2 border-[#111111] bg-white p-8 sm:p-12 cursor-target" data-cursor="STAGE 01">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#111111] pb-6 mb-6">
              <h3 className="font-monolith text-2xl sm:text-4xl uppercase">01. Cloud Counselage</h3>
              <span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#111111] text-[#F5F5F3]">JULY 2024 – JAN 2025</span>
            </div>
            <div className="font-mono-tech text-xs font-bold text-[#FF4D00] uppercase tracking-wider mb-3">
              React Developer Intern — Pune, India
            </div>
            <p className="text-base sm:text-lg text-[#111111]/80 max-w-3xl leading-relaxed">
              Developed <strong>20+ reusable React.js components</strong> using component-driven architecture, built responsive interfaces with Tailwind CSS and Context API, integrated Firebase Authentication &amp; Realtime Database, and optimized frontend responsiveness.
            </p>
          </div>

          <div className="stack-card border-2 border-[#111111] bg-[#111111] text-[#F5F5F3] p-8 sm:p-12 cursor-target" data-cursor="STAGE 02">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/25 pb-6 mb-6">
              <h3 className="font-monolith text-2xl sm:text-4xl uppercase">02. Cognizant Solutions</h3>
              <span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#FF4D00] text-white">DEC 2022 – DEC 2023</span>
            </div>
            <div className="font-mono-tech text-xs font-bold text-[#FF4D00] uppercase tracking-wider mb-3">
              Programmer (SAP Basis &amp; Security) — Chennai, India
            </div>
            <p className="text-base sm:text-lg text-white/80 max-w-3xl leading-relaxed">
              Supported enterprise SAP Basis &amp; Security operations including system monitoring, user access management, transport management, and incident resolution. Assisted with system upgrades and completed Cloud Computing training.
            </p>
          </div>

          <div className="stack-card border-2 border-[#111111] bg-[#FF4D00] text-white p-8 sm:p-12 cursor-target" data-cursor="STAGE 03">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/35 pb-6 mb-6">
              <h3 className="font-monolith text-2xl sm:text-4xl uppercase">03. Tech Stack Matrix</h3>
              <span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#111111] text-white">FULL STACK + AI</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-white/95 leading-relaxed">
              <div><strong>AI / LLM Engineering:</strong> Python, RAG, Hugging Face Transformers, FastAPI, Prompt Engineering, Embeddings, Vector Databases</div>
              <div><strong>Frontend:</strong> React.js, Next.js (App Router), JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, GSAP, Responsive Design</div>
              <div><strong>Backend &amp; Databases:</strong> Node.js, Express.js, EJS, REST API Design, MongoDB, ChromaDB, Firebase</div>
              <div><strong>Architecture &amp; Tools:</strong> Context API, Component-Driven Architecture, Git, GitHub, Vite, Webpack, NPM, Figma</div>
            </div>
          </div>

          <div className="stack-card border-2 border-[#111111] bg-white p-8 sm:p-12 cursor-target" data-cursor="STAGE 04">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#111111] pb-6 mb-6">
              <h3 className="font-monolith text-2xl sm:text-4xl uppercase">04. Education</h3>
              <span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#111111] text-[#F5F5F3]">PUNE, INDIA</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-[#111111]/85 leading-relaxed">
              <div>
                <div className="font-monolith text-lg uppercase text-[#111111]">D. Y. Patil University</div>
                <div className="font-mono-tech text-xs text-[#FF4D00] font-bold mt-1">JULY 2024 – NOV 2026</div>
                <p className="mt-2">MBA (Artificial Intelligence &amp; Machine Learning) — <strong>GPA: 8.74/10</strong></p>
              </div>
              <div>
                <div className="font-monolith text-lg uppercase text-[#111111]">Christ College Pune (SPPU)</div>
                <div className="font-mono-tech text-xs text-[#FF4D00] font-bold mt-1">JULY 2019 – OCT 2022</div>
                <p className="mt-2">B.Sc. Computer Science — <strong>GPA: 9.3/10</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
