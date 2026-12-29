import React from "react";
export default function Projects({ onSelect }) { return (<div onClick={(e) => { const card = e.target.closest("[data-project]"); if (card) onSelect(card.dataset.project); }} onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && e.target.dataset.project) { e.preventDefault(); onSelect(e.target.dataset.project); } }}>
<section id="projects" className="bg-[#F5F5F3] border-b border-[#111111]">
<div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
<div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#111111] pb-6 mb-14 gap-4">
<div>
<div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 03. SELECTED PROJECTS</div>
<h2 className="font-monolith text-3xl sm:text-5xl uppercase">Shipped Builds.</h2>
</div>
<div className="font-mono-tech text-xs text-[#111111]/70">
          CLICK ANY CARD FOR ARCHITECTURE DETAILS
        </div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">

<article className="group cursor-target cursor-pointer" data-cursor="INSPECT" role="button" tabIndex={0} data-project="rag">
<div className="shutter-curtain border border-[#111111] bg-[#111111] aspect-[16/10] relative overflow-hidden">
<svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
<rect width="800" height="500" fill="#18191B"></rect>
<path d="M0 100H800M0 200H800M0 300H800M0 400H800M160 0V500M320 0V500M480 0V500M640 0V500" stroke="rgba(255,255,255,0.06)" strokeWidth="1"></path>
<rect x="90" y="130" width="240" height="230" fill="#232528" stroke="#F5F5F3" strokeWidth="2"></rect>
<rect x="400" y="100" width="310" height="260" fill="#FF4D00" fill-opacity="0.9" stroke="#111111" strokeWidth="2"></rect>
<line x1="330" y1="245" x2="400" y2="245" stroke="#F5F5F3" strokeWidth="4" stroke-dasharray="8 6"></line>
<text x="115" y="425" fill="#F5F5F3" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">FLAN-T5 + FASTAPI</text>
<text x="540" y="425" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">CHROMADB / RAG</text>
</svg>
<div className="absolute top-4 left-4 bg-[#F5F5F3] text-[#111111] font-mono-tech text-[10px] font-bold px-3 py-1 border border-[#111111]">
              01 / AI & LLM
            </div>
</div>
<div className="border-x border-b border-[#111111] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div>
<h3 className="font-monolith text-xl uppercase">RAG-Based Document Chatbot</h3>
<p className="font-mono-tech text-xs text-[#111111]/65 mt-1">HUGGING FACE • FASTAPI • PYTHON • CHROMADB</p>
</div>
<span className="font-mono-tech text-xs font-bold text-[#FF4D00]">DETAILS →</span>
</div>
</article>

<article className="group cursor-target cursor-pointer" data-cursor="INSPECT" role="button" tabIndex={0} data-project="nexora">
<div className="shutter-curtain border border-[#111111] bg-[#111111] aspect-[16/10] relative overflow-hidden">
<svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
<rect width="800" height="500" fill="#111111"></rect>
<path d="M0 125H800M0 250H800M0 375H800M200 0V500M400 0V500M600 0V500" stroke="rgba(255,77,0,0.14)" strokeWidth="1"></path>
<rect x="110" y="130" width="180" height="230" fill="#F5F5F3"></rect>
<rect x="330" y="130" width="360" height="100" fill="#232528" stroke="#FF4D00" strokeWidth="2"></rect>
<rect x="330" y="260" width="360" height="100" fill="#232528" stroke="#F5F5F3" strokeWidth="2"></rect>
<text x="110" y="425" fill="#F5F5F3" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">NEXT.JS APP ROUTER</text>
<text x="530" y="425" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">MONGODB + OAUTH</text>
</svg>
<div className="absolute top-4 left-4 bg-[#FF4D00] text-white font-mono-tech text-[10px] font-bold px-3 py-1 border border-[#111111]">
              02 / FULL STACK
            </div>
</div>
<div className="border-x border-b border-[#111111] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div>
<h3 className="font-monolith text-xl uppercase">Nexora</h3>
<p className="font-mono-tech text-xs text-[#111111]/65 mt-1">NEXT.JS • TAILWIND CSS • MONGODB • NEXTAUTH.JS</p>
</div>
<span className="font-mono-tech text-xs font-bold text-[#FF4D00]">DETAILS →</span>
</div>
</article>

<article className="group cursor-target cursor-pointer" data-cursor="INSPECT" role="button" tabIndex={0} data-project="corporate">
<div className="shutter-curtain border border-[#111111] bg-[#111111] aspect-[16/10] relative overflow-hidden">
<svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
<rect width="800" height="500" fill="#1C1D20"></rect>
<circle cx="260" cy="230" r="90" fill="none" stroke="#F5F5F3" strokeWidth="2"></circle>
<circle cx="260" cy="230" r="55" fill="#FF4D00"></circle>
<circle cx="520" cy="230" r="90" fill="#111111" stroke="#FF4D00" strokeWidth="3"></circle>
<line x1="260" y1="230" x2="520" y2="230" stroke="#F5F5F3" strokeWidth="3" stroke-dasharray="10 8"></line>
<text x="110" y="425" fill="#F5F5F3" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">EMPLOYEE NETWORK</text>
<text x="530" y="425" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">REACT + FIREBASE</text>
</svg>
<div className="absolute top-4 left-4 bg-[#F5F5F3] text-[#111111] font-mono-tech text-[10px] font-bold px-3 py-1 border border-[#111111]">
              03 / INTERNAL PLATFORM
            </div>
</div>
<div className="border-x border-b border-[#111111] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div>
<h3 className="font-monolith text-xl uppercase">Corporate Classified</h3>
<p className="font-mono-tech text-xs text-[#111111]/65 mt-1">REACT.JS • TAILWIND CSS • FIREBASE • RBAC</p>
</div>
<span className="font-mono-tech text-xs font-bold text-[#FF4D00]">DETAILS →</span>
</div>
</article>

<article className="group cursor-target cursor-pointer" data-cursor="INSPECT" role="button" tabIndex={0} data-project="cryptorin">
<div className="shutter-curtain border border-[#111111] bg-[#111111] aspect-[16/10] relative overflow-hidden">
<svg viewBox="0 0 800 500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
<rect width="800" height="500" fill="#F5F5F3"></rect>
<polyline points="80,340 200,290 310,320 430,190 540,220 680,110" fill="none" stroke="#FF4D00" strokeWidth="8"></polyline>
<line x1="80" y1="360" x2="700" y2="360" stroke="#111111" strokeWidth="3"></line>
<rect x="170" y="290" width="24" height="70" fill="#111111"></rect>
<rect x="418" y="190" width="24" height="170" fill="#111111"></rect>
<rect x="668" y="110" width="24" height="250" fill="#FF4D00"></rect>
<text x="100" y="435" fill="#111111" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">CRYPTORIN SCREENER</text>
<text x="540" y="435" fill="#FF4D00" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">GITHUB / ACTIVE</text>
</svg>
<div className="absolute top-4 left-4 bg-[#111111] text-white font-mono-tech text-[10px] font-bold px-3 py-1 border border-[#111111]">
              04 / GITHUB SPOTLIGHT
            </div>
</div>
<div className="border-x border-b border-[#111111] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div>
<h3 className="font-monolith text-xl uppercase">CryptoRin</h3>
<p className="font-mono-tech text-xs text-[#111111]/65 mt-1">CRYPTO SCREENER APP • GITHUB.COM/SURAJNAIRX</p>
</div>
<span className="font-mono-tech text-xs font-bold text-[#FF4D00]">DETAILS →</span>
</div>
</article>
</div>
</div>
</section>
</div>); }