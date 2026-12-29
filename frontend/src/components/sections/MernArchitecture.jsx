import React from "react";
export default function MernArchitecture() { return (
<section id="mern" className="bg-[#F5F5F3] border-b border-[#111111]">
<div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
<div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#111111] pb-6 mb-14 gap-4">
<div>
<div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 02. MERN STACK DEVELOPMENT</div>
<h2 className="font-monolith text-3xl sm:text-5xl uppercase">End-To-End Architecture.</h2>
</div>
<div className="font-mono-tech text-xs text-[#111111]/70 max-w-sm">
          Single-language JavaScript pipeline from database query to reactive browser UI.
        </div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111111]">
<div className="bg-white p-8 border-r border-b border-[#111111] cursor-target" data-cursor="DATABASE">
<div className="font-mono-tech text-xs font-bold text-[#FF4D00] mb-4">01 / M</div>
<h3 className="font-monolith text-2xl uppercase mb-3">MongoDB</h3>
<p className="text-sm text-[#111111]/80 leading-relaxed">
            NoSQL document database storing flexible, JSON-like records. Ideal for dynamic schemas, user profiles, feeds, and fast CRUD iteration.
          </p>
</div>
<div className="bg-[#111111] text-[#F5F5F3] p-8 border-r border-b border-[#111111] cursor-target" data-cursor="API LAYER">
<div className="font-mono-tech text-xs font-bold text-[#FF4D00] mb-4">02 / E</div>
<h3 className="font-monolith text-2xl uppercase mb-3">Express.js</h3>
<p className="text-sm text-white/80 leading-relaxed">
            Minimal Node.js web framework powering REST APIs, clean routing, authentication flows, validation, and request middleware.
          </p>
</div>
<div className="bg-[#FF4D00] text-white p-8 border-r border-b border-[#111111] cursor-target" data-cursor="FRONTEND">
<div className="font-mono-tech text-xs font-bold text-[#111111] mb-4">03 / R</div>
<h3 className="font-monolith text-2xl uppercase mb-3">React.js</h3>
<p className="text-sm text-white/95 leading-relaxed">
            Component-driven UI library for responsive, stateful SPAs and dashboards using hooks, Context API, and React Router.
          </p>
</div>
<div className="bg-white p-8 border-r border-b border-[#111111] cursor-target" data-cursor="RUNTIME">
<div className="font-mono-tech text-xs font-bold text-[#FF4D00] mb-4">04 / N</div>
<h3 className="font-monolith text-2xl uppercase mb-3">Node.js</h3>
<p className="text-sm text-[#111111]/80 leading-relaxed">
            Asynchronous, event-driven JavaScript runtime executing server-side business logic and concurrent I/O efficiently.
          </p>
</div>
</div>

<div className="mt-8 border border-[#111111] bg-white p-6 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs font-bold uppercase">
<span>REACT UI</span>
<span className="text-[#FF4D00]">→ JSON / REST →</span>
<span>EXPRESS + NODE.JS</span>
<span className="text-[#FF4D00]">→ CRUD →</span>
<span>MONGODB</span>
<span className="text-[#FF4D00]">→ RESPONSE →</span>
<span>BROWSER STATE</span>
</div>
</div>
</section>
); }
