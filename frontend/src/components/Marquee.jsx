import React from "react";
import { MARQUEE_ITEMS } from "../data/portfolioData";

export default function Marquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-container overflow-hidden bg-[#FF4D00] text-[#111111] border-b border-[#111111] py-4 select-none">
      <div id="velocity-marquee" className="marquee-track font-monolith text-lg sm:text-2xl uppercase tracking-tight gap-10">
        {repeated.map((item, idx) => (
          <React.Fragment key={`${item}-${idx}`}>
            <span>{item}</span>
            <span>•</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
