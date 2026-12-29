import React from "react";
export default function Metrics() { return (
<section id="metrics" className="bg-[#111111] text-[#F5F5F3] border-b border-[#111111]">
<div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-28">
<div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/20 pb-6 mb-14 gap-4">
<div>
<div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">// 01. PROFILE METRICS</div>
<h2 className="font-monolith text-3xl sm:text-5xl uppercase">Proof Of Work.</h2>
</div>
<div className="font-mono-tech text-xs text-white/60 max-w-xs">
          Verified numbers across GitHub repositories, internships, and academic degrees.
        </div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/20">
<div className="p-8 border-r border-b border-white/20 cursor-target" data-cursor="GITHUB">
<div className="font-mono-tech text-[11px] text-[#FF4D00] mb-4">INDEX_01</div>
<div className="font-monolith text-5xl sm:text-6xl leading-none">
<span className="kinetic-counter" data-target="88" data-decimals="0">0</span>
</div>
<div className="font-semibold text-base mt-3 text-white">Public Repositories</div>
<p className="font-mono-tech text-[11px] text-white/55 mt-1">github.com/Surajnairx</p>
</div>
<div className="p-8 border-r border-b border-white/20 cursor-target" data-cursor="COMPONENTS">
<div className="font-mono-tech text-[11px] text-[#FF4D00] mb-4">INDEX_02</div>
<div className="font-monolith text-5xl sm:text-6xl leading-none">
<span className="kinetic-counter" data-target="20" data-decimals="0">0</span>+
          </div>
<div className="font-semibold text-base mt-3 text-white">React Components</div>
<p className="font-mono-tech text-[11px] text-white/55 mt-1">Built at Cloud Counselage</p>
</div>
<div className="p-8 border-r border-b border-white/20 cursor-target" data-cursor="B.SC CS">
<div className="font-mono-tech text-[11px] text-[#FF4D00] mb-4">INDEX_03</div>
<div className="font-monolith text-5xl sm:text-6xl leading-none">
<span className="kinetic-counter" data-target="9.3" data-decimals="1">0.0</span>
</div>
<div className="font-semibold text-base mt-3 text-white">B.Sc. CS GPA (/10)</div>
<p className="font-mono-tech text-[11px] text-white/55 mt-1">Christ College Pune (SPPU)</p>
</div>
<div className="p-8 border-r border-b border-white/20 cursor-target" data-cursor="MBA AI/ML">
<div className="font-mono-tech text-[11px] text-[#FF4D00] mb-4">INDEX_04</div>
<div className="font-monolith text-5xl sm:text-6xl leading-none">
<span className="kinetic-counter" data-target="8.76" data-decimals="2">0.00</span>
</div>
<div className="font-semibold text-base mt-3 text-white">MBA AI & ML GPA (/10)</div>
<p className="font-mono-tech text-[11px] text-white/55 mt-1">D. Y. Patil University</p>
</div>
</div>
</div>
</section>
); }
