import React from "react";
export default function Experience() { return (
<section id="experience" className="bg-[#F5F5F3] border-b border-[#111111]">
<div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
<div className="border-b border-[#111111] pb-6 mb-14">
<div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 04. CAREER & CREDENTIALS</div>
<h2 className="font-monolith text-3xl sm:text-5xl uppercase">4-Stage Stacking Deck.</h2>
</div>
<div className="space-y-8 pb-12">
<div className="stack-card border-2 border-[#111111] bg-white p-8 sm:p-12 cursor-target" data-cursor="EXPERIENCE 01">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#111111] pb-6 mb-6">
<div>
<h3 className="font-monolith text-2xl sm:text-4xl uppercase">01. React Developer Intern</h3>
<div className="font-mono-tech text-xs font-bold text-[#FF4D00] mt-1">CLOUD COUNSELAGE • PUNE, INDIA</div>
</div>
<span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#111111] text-[#F5F5F3]">JULY 2024 – JAN 2025</span>
</div>
<ul className="text-sm sm:text-base text-[#111111]/85 max-w-3xl leading-relaxed space-y-2 list-disc list-inside">
<li>Developed <strong>20+ reusable React.js components</strong> using component-driven architecture for UI consistency.</li>
<li>Built responsive interfaces with React.js, Tailwind CSS, and Context API for global state management.</li>
<li>Integrated Firebase Authentication & Realtime Database for secure access and real-time updates.</li>
<li>Debugged and optimized frontend features using browser developer tools.</li>
</ul>
</div>
<div className="stack-card border-2 border-[#111111] bg-[#111111] text-[#F5F5F3] p-8 sm:p-12 cursor-target" data-cursor="EXPERIENCE 02">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/25 pb-6 mb-6">
<div>
<h3 className="font-monolith text-2xl sm:text-4xl uppercase">02. Programmer (SAP Basis & Security)</h3>
<div className="font-mono-tech text-xs font-bold text-[#FF4D00] mt-1">COGNIZANT TECHNOLOGY SOLUTIONS • CHENNAI, INDIA</div>
</div>
<span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#FF4D00] text-white">DEC 2022 – DEC 2023</span>
</div>
<ul className="text-sm sm:text-base text-white/85 max-w-3xl leading-relaxed space-y-2 list-disc list-inside">
<li>Supported enterprise SAP Basis & Security operations: monitoring, user access, transport, and incident resolution.</li>
<li>Assisted with system upgrades and performance optimization across SAP environments.</li>
<li>Completed technical training in SAP Basis, Security, and Cloud Computing.</li>
</ul>
</div>
<div className="stack-card border-2 border-[#111111] bg-[#FF4D00] text-white p-8 sm:p-12 cursor-target" data-cursor="TECH STACK">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/35 pb-6 mb-6">
<h3 className="font-monolith text-2xl sm:text-4xl uppercase">03. Technical Capabilities</h3>
<span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#111111] text-white">FULL STACK + AI</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
<div><strong>AI / LLM:</strong> Python, RAG, Hugging Face Transformers, FastAPI, Prompt Engineering, Embeddings, Vector DBs</div>
<div><strong>Frontend:</strong> React.js, Next.js (App Router), JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, GSAP</div>
<div><strong>Backend:</strong> Node.js, Express.js, EJS, REST API Design</div>
<div><strong>Databases & Tools:</strong> MongoDB, ChromaDB, Git, GitHub, Vite, Webpack, NPM, Figma</div>
</div>
</div>
<div className="stack-card border-2 border-[#111111] bg-white p-8 sm:p-12 cursor-target" data-cursor="EDUCATION">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#111111] pb-6 mb-6">
<h3 className="font-monolith text-2xl sm:text-4xl uppercase">04. Education</h3>
<span className="font-mono-tech text-xs font-bold px-3 py-1.5 bg-[#111111] text-[#F5F5F3]">ACADEMICS</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm sm:text-base">
<div className="border border-[#111111] p-5 bg-[#F5F5F3]">
<div className="font-monolith text-lg uppercase">D. Y. Patil University</div>
<div className="text-[#111111]/80 mt-1">MBA — Artificial Intelligence & Machine Learning</div>
<div className="font-mono-tech text-xs font-bold text-[#FF4D00] mt-2">GPA: 8.76 / 10 • JULY 2024 – PRESENT</div>
</div>
<div className="border border-[#111111] p-5 bg-[#F5F5F3]">
<div className="font-monolith text-lg uppercase">Christ College Pune (SPPU)</div>
<div className="text-[#111111]/80 mt-1">B.Sc. — Computer Science</div>
<div className="font-mono-tech text-xs font-bold text-[#FF4D00] mt-2">GPA: 9.3 / 10 • JULY 2019 – OCT 2022</div>
</div>
</div>
</div>
</div>
</div>
</section>
); }
