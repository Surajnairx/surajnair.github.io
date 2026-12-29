import React from "react";
export default function Header() { return (
<header className="sticky top-0 z-50 bg-[#F5F5F3]/95 backdrop-blur-sm border-b border-[#111111]">
<div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
<a href="#top" className="flex items-center gap-3 cursor-target" data-cursor="TOP">

<svg width="34" height="22" viewBox="0 0 90 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
<path d="M0 6H38V20H16V24H38V54H0V40H22V36H0V6Z" fill="#111111"></path>
<path d="M48 6H64L74 30V6H90V54H74L64 30V54H48V6Z" fill="#FF4D00"></path>
</svg>
<span className="font-monolith text-base sm:text-lg tracking-tight uppercase">
          SURAJ<span className="text-[#FF4D00]">.</span>NAIR
        </span>
</a>
<nav className="hidden md:flex items-center gap-7 font-mono-tech text-xs font-semibold uppercase tracking-wider">
<a href="#metrics" className="hover:text-[#FF4D00] transition cursor-target" data-cursor="METRICS">01 Metrics</a>
<a href="#mern" className="hover:text-[#FF4D00] transition cursor-target" data-cursor="MERN">02 MERN Stack</a>
<a href="#projects" className="hover:text-[#FF4D00] transition cursor-target" data-cursor="PROJECTS">03 Projects</a>
<a href="#experience" className="hover:text-[#FF4D00] transition cursor-target" data-cursor="EXPERIENCE">04 Experience</a>
<a href="#contact" className="hover:text-[#FF4D00] transition cursor-target" data-cursor="CONTACT">05 Contact</a>
</nav>
<a href="#contact" className="brutalist-box px-4 py-2 bg-[#111111] text-[#F5F5F3] font-mono-tech text-[11px] font-bold uppercase tracking-wider hover:bg-[#FF4D00] transition cursor-target" data-cursor="HIRE ME">
        Hire / Connect
      </a>
</div>
</header>
); }
