import React from "react";
import { METRICS } from "../data/portfolioData";

export default function MetricsSection() {
  return (
    <section id="metrics" className="bg-[#111111] text-[#F5F5F3] border-b border-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/20 pb-6 mb-14 gap-4">
          <div>
            <div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 01. LEGACY METRICS</div>
            <h2 className="font-monolith text-3xl sm:text-5xl uppercase">Built to Measure.</h2>
          </div>
          <div className="font-mono-tech text-xs text-white/60 max-w-xs">
            Public GitHub engineering volume, component architecture output, enterprise IT experience, and academic rigor.
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/20">
          {METRICS.map((m) => (
            <div key={m.id} className="p-8 border-r border-b border-white/20 cursor-target" data-cursor={m.cursor}>
              <div className="font-mono-tech text-[11px] text-[#FF4D00] mb-4">{m.id}</div>
              <div className="font-monolith text-5xl sm:text-6xl leading-none">
                <span className="kinetic-counter" data-target={m.target} data-decimals={m.decimals}>
                  {m.decimals > 0 ? "0.0" : "0"}
                </span>
                {m.suffix}
              </div>
              <div className="font-semibold text-base mt-3 text-white">{m.label}</div>
              <p className="font-mono-tech text-[11px] text-white/55 mt-1">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
