import React from "react";
import { MERN_PILLARS } from "../data/portfolioData";

const STYLES = {
  light: {
    card: "bg-white text-[#111111]",
    badge: "bg-[#111111] text-[#F5F5F3]",
    letter: "text-[#FF4D00]",
    desc: "text-[#111111]/80"
  },
  dark: {
    card: "bg-[#111111] text-[#F5F5F3]",
    badge: "bg-[#FF4D00] text-white",
    letter: "text-[#FF4D00]",
    desc: "text-white/80"
  },
  orange: {
    card: "bg-[#FF4D00] text-white",
    badge: "bg-[#111111] text-white",
    letter: "text-[#111111]",
    desc: "text-white/95"
  }
};

export default function MernSection() {
  return (
    <section id="mern" className="bg-[#F5F5F3] swiss-grid-light border-b border-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#111111] pb-6 mb-12 gap-4">
          <div>
            <div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 02. FULL-STACK ARCHITECTURE</div>
            <h2 className="font-monolith text-3xl sm:text-5xl uppercase">MERN Stack Development.</h2>
          </div>
          <div className="font-mono-tech text-xs text-[#111111]/70 max-w-sm">
            Unified JavaScript &amp; JSON pipeline from database document storage to responsive browser rendering.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#111111]">
          {MERN_PILLARS.map((p) => {
            const s = STYLES[p.theme];
            return (
              <div key={p.letter} className={`p-8 sm:p-10 ${s.card} border-r border-b border-[#111111] cursor-target`} data-cursor={p.cursor}>
                <div className="flex items-center justify-between mb-4">
                  <span className={`font-mono-tech text-xs font-bold px-2.5 py-1 ${s.badge}`}>{p.num}</span>
                  <span className={`font-monolith text-3xl ${s.letter}`}>{p.letter}</span>
                </div>
                <h3 className="font-monolith text-2xl uppercase mb-3">{p.title}</h3>
                <p className={`text-sm sm:text-base ${s.desc} leading-relaxed`}>{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 border border-[#111111] bg-[#111111] text-[#F5F5F3] p-5 sm:p-6">
          <div className="font-mono-tech text-[10px] text-[#FF4D00] font-bold tracking-widest uppercase mb-3">
            // DATA FLOW ARCHITECTURE
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono-tech text-xs sm:text-sm font-semibold">
            <span className="px-3 py-2 border border-white/25 bg-[#18191C]">React Client</span>
            <span className="text-[#FF4D00] font-bold">→</span>
            <span className="px-3 py-2 border border-white/25 bg-[#18191C]">Express / Node.js REST API</span>
            <span className="text-[#FF4D00] font-bold">→</span>
            <span className="px-3 py-2 border border-white/25 bg-[#18191C]">MongoDB</span>
            <span className="text-[#FF4D00] font-bold">→</span>
            <span className="px-3 py-2 border border-[#FF4D00] bg-[#FF4D00] text-white">JSON Response</span>
          </div>
        </div>

        <div className="mt-6 border border-[#111111] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed max-w-4xl">
            <strong className="font-bold text-[#111111]">Beyond Core MERN:</strong> I extend this foundation with{" "}
            <strong className="font-bold">Tailwind CSS</strong> for rapid UI systems,{" "}
            <strong className="font-bold">FastAPI</strong> for high-performance Python microservices, and{" "}
            <strong className="font-bold">RAG / LLM pipelines</strong> backed by Hugging Face Transformers and ChromaDB vector search.
          </p>
          <span className="font-mono-tech text-xs font-bold text-[#FF4D00] shrink-0 uppercase tracking-wider">MERN + AI/LLM</span>
        </div>

      </div>
    </section>
  );
}
