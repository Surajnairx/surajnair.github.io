import React from "react";

export default function Preloader() {
  return (
    <div id="preloader" aria-hidden="true">
      <div className="flex items-center justify-between font-mono-tech text-xs tracking-widest text-white/60">
        <span>SURAJ NAIR — PORTFOLIO</span>
        <span>PUNE, INDIA</span>
      </div>
      <div className="overflow-hidden">
        <div id="preloader-title" className="font-monolith text-5xl sm:text-7xl lg:text-9xl uppercase leading-none text-white">
          SURAJ<span className="text-[#FF4D00]">.</span>NAIR
        </div>
      </div>
      <div className="flex items-end justify-between border-t border-white/20 pt-4 font-mono-tech text-xs">
        <span className="text-[#FF4D00]">INITIALIZING MERN &amp; AI/LLM ENGINE</span>
        <span id="preloader-pct" className="text-white font-bold text-lg">00%</span>
      </div>
    </div>
  );
}
