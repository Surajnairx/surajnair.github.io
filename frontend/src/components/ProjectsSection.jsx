import React from "react";
import { PROJECTS } from "../data/portfolioData";

function ProjectArtwork({ id }) {
  if (id === "rag-chatbot") {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
        <rect width="800" height="500" fill="#18191B" />
        <path d="M0 100H800M0 200H800M0 300H800M0 400H800M160 0V500M320 0V500M480 0V500M640 0V500" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <rect x="90" y="130" width="180" height="230" fill="#232528" stroke="#F5F5F3" strokeWidth="2" />
        <rect x="115" y="160" width="130" height="28" fill="#FF4D00" />
        <rect x="115" y="205" width="130" height="16" fill="#F5F5F3" fillOpacity="0.25" />
        <rect x="115" y="235" width="100" height="16" fill="#F5F5F3" fillOpacity="0.25" />
        <line x1="270" y1="245" x2="400" y2="175" stroke="#FF4D00" strokeWidth="3" />
        <line x1="270" y1="245" x2="400" y2="245" stroke="#F5F5F3" strokeWidth="2" strokeDasharray="6 6" />
        <line x1="270" y1="245" x2="400" y2="315" stroke="#FF4D00" strokeWidth="3" />
        <rect x="400" y="120" width="310" height="240" fill="#111111" stroke="#FF4D00" strokeWidth="2.5" />
        <circle cx="475" cy="185" r="24" fill="#FF4D00" />
        <circle cx="555" cy="245" r="24" fill="#F5F5F3" />
        <circle cx="635" cy="185" r="18" fill="#2A2C30" stroke="#F5F5F3" strokeWidth="2" />
        <circle cx="475" cy="305" r="18" fill="#2A2C30" stroke="#FF4D00" strokeWidth="2" />
        <circle cx="635" cy="305" r="22" fill="#FF4D00" fillOpacity="0.6" stroke="#F5F5F3" strokeWidth="1.5" />
        <text x="90" y="425" fill="#F5F5F3" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">FLAN-T5 // CHROMADB</text>
        <text x="530" y="425" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">COSINE &gt;= 0.35</text>
      </svg>
    );
  }
  if (id === "nexora") {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
        <rect width="800" height="500" fill="#111111" />
        <path d="M0 125H800M0 250H800M0 375H800M200 0V500M400 0V500M600 0V500" stroke="rgba(255,77,0,0.14)" strokeWidth="1" />
        <rect x="90" y="100" width="620" height="280" fill="#1C1D20" stroke="#F5F5F3" strokeWidth="2" />
        <rect x="90" y="100" width="620" height="44" fill="#FF4D00" />
        <rect x="115" y="170" width="160" height="185" fill="#111111" stroke="#F5F5F3" strokeWidth="1.5" />
        <rect x="300" y="170" width="385" height="82" fill="#2A2C30" stroke="#FF4D00" strokeWidth="2" />
        <rect x="300" y="273" width="182" height="82" fill="#F5F5F3" fillOpacity="0.1" stroke="#F5F5F3" strokeWidth="1.5" />
        <rect x="503" y="273" width="182" height="82" fill="#FF4D00" fillOpacity="0.85" stroke="#111111" strokeWidth="1.5" />
        <text x="90" y="425" fill="#F5F5F3" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">NEXT.JS_APP_ROUTER</text>
        <text x="530" y="425" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">MONGODB + OAUTH</text>
      </svg>
    );
  }
  if (id === "corporate-classified") {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
        <rect width="800" height="500" fill="#1C1D20" />
        <rect x="85" y="130" width="185" height="230" fill="#111111" stroke="#F5F5F3" strokeWidth="2" />
        <rect x="308" y="130" width="185" height="230" fill="#FF4D00" stroke="#111111" strokeWidth="2" />
        <rect x="530" y="130" width="185" height="230" fill="#F5F5F3" stroke="#111111" strokeWidth="2" />
        <line x1="85" y1="245" x2="715" y2="245" stroke="#111111" strokeWidth="2" strokeDasharray="10 8" />
        <text x="108" y="190" fill="#F5F5F3" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">RBAC_AUTH</text>
        <text x="330" y="190" fill="#FFFFFF" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">CONTEXT_API</text>
        <text x="553" y="190" fill="#111111" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">FIREBASE</text>
        <text x="85" y="425" fill="#F5F5F3" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">EMPLOYEE_NETWORK</text>
        <text x="560" y="425" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">REACT ROUTER</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
      <rect width="800" height="500" fill="#F5F5F3" />
      <rect x="85" y="100" width="630" height="270" fill="#111111" />
      <rect x="130" y="250" width="52" height="90" fill="#F5F5F3" />
      <rect x="208" y="210" width="52" height="130" fill="#FF4D00" />
      <rect x="286" y="235" width="52" height="105" fill="#F5F5F3" fillOpacity="0.4" />
      <rect x="364" y="165" width="52" height="175" fill="#FF4D00" />
      <rect x="442" y="195" width="52" height="145" fill="#F5F5F3" />
      <rect x="520" y="135" width="52" height="205" fill="#FF4D00" />
      <rect x="598" y="180" width="52" height="160" fill="#F5F5F3" fillOpacity="0.7" />
      <polyline points="156,240 234,200 312,225 390,155 468,185 546,125 624,170" fill="none" stroke="#FF4D00" strokeWidth="4" />
      <text x="85" y="425" fill="#111111" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">CRYPTORIN_SCREENER</text>
      <text x="530" y="425" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">GITHUB FEATURED</text>
    </svg>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="bg-[#F5F5F3] border-b border-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#111111] pb-6 mb-14 gap-4">
          <div>
            <div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 03. FEATURED PROJECTS</div>
            <h2 className="font-monolith text-3xl sm:text-5xl uppercase">Selected Systems.</h2>
          </div>
          <div className="font-mono-tech text-xs text-[#111111]/70">
            SHUTTER-WIPED CASE STUDIES — CLICK FOR TECHNICAL BREAKDOWN
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="group cursor-target cursor-pointer project-card"
              data-cursor="VIEW DETAILS"
            >
              <div className="shutter-curtain border border-[#111111] bg-[#111111] aspect-[16/10] relative overflow-hidden">
                <ProjectArtwork id={project.id} />
                <div className={`absolute top-4 left-4 ${project.badgeClass} font-mono-tech text-[10px] font-bold px-3 py-1 border border-[#111111]`}>
                  {project.tag}
                </div>
              </div>
              <div className="border-x border-b border-[#111111] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-monolith text-xl uppercase">{project.title}</h3>
                  <p className="font-mono-tech text-xs text-[#111111]/65 mt-1">{project.stackShort}</p>
                </div>
                <span className="font-mono-tech text-xs font-bold text-[#FF4D00] shrink-0">VIEW DETAILS →</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
