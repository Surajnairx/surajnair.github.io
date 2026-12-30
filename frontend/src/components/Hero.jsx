import React from "react";

export default function Hero() {
  return (
    <section id="top" className="swiss-grid-light border-b border-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111] pb-4 mb-10 font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#FF4D00] inline-block" aria-hidden="true" />
            <span>FULL STACK (MERN / NEXT.JS) &amp; AI/LLM ENGINEER</span>
          </div>
          <div className="text-[#111111]/70">
            PUNE, MAHARASHTRA, INDIA •{" "}
            <a
              href="https://github.com/Surajnairx"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF4D00] hover:underline"
            >
              GITHUB.COM/SURAJNAIRX
            </a>
          </div>
        </div>

        <h1 className="font-monolith text-[12vw] sm:text-[9.5vw] lg:text-[7.8vw] leading-[0.88] uppercase text-[#111111]">
          <span className="line-mask"><span className="line-inner">SURAJ</span></span>
          <span className="line-mask"><span className="line-inner text-[#FF4D00]">NAIR</span></span>
        </h1>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 border-t border-[#111111] pt-8 gap-8 items-end">
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-[#111111]/85 max-w-2xl">
  Building scalable <strong className="font-bold text-[#111111]">MERN Stack</strong> web
  applications, clean REST APIs, and{" "}
  <strong className="font-bold text-[#111111]">RAG / LLM</strong> pipelines powered by FastAPI,
  Hugging Face Transformers, and ChromaDB.
</p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-4">
            <a
              href="#projects"
              className="brutalist-box px-7 py-4 bg-[#FF4D00] text-white font-mono-tech text-xs font-bold uppercase tracking-widest border border-[#111111] hover:bg-[#111111] transition cursor-target"
              data-cursor="VIEW WORK"
            >
              View Projects →
            </a>
            <a
              href="https://github.com/Surajnairx"
              target="_blank"
              rel="noopener noreferrer"
              className="brutalist-box px-7 py-4 bg-white text-[#111111] font-mono-tech text-xs font-bold uppercase tracking-widest border border-[#111111] hover:bg-[#111111] hover:text-white transition cursor-target"
              data-cursor="GITHUB"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
