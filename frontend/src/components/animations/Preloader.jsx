import React from "react";

export default function Preloader() {
  return (
    <div
      id="preloader"
      aria-hidden="true"
      className="fixed inset-0 z-[9998] flex flex-col justify-between bg-[#111111] p-8 text-white"
    >
      {/* Preloader Header */}
      <div className="flex items-center justify-between font-mono-tech text-xs tracking-widest text-white/60">
        <span>SURAJ NAIR // PORTFOLIO</span>
        <span>PUNE, INDIA</span>
      </div>

      {/* Preloader Branding */}
      <div className="overflow-hidden">
        <div
          id="preloader-title"
          className="font-monolith text-5xl uppercase leading-none text-white sm:text-7xl lg:text-9xl"
        >
          SN<span className="text-[#FF4D00]">.</span>DEV
        </div>
      </div>

      {/* Loading Status */}
      <div className="flex items-end justify-between border-t border-white/20 pt-4 font-mono-tech text-xs">
        <span className="text-[#FF4D00]">
          LOADING FULL STACK & AI/LLM SYSTEM
        </span>

        <span
          id="preloader-pct"
          className="text-lg font-bold text-white"
        >
          00%
        </span>
      </div>
    </div>
  );
}