import React, { useEffect } from "react";
import { PROJECTS_MAP } from "../data/portfolioData";

export default function ProjectModal({ projectId, onClose }) {
  const data = projectId ? PROJECTS_MAP[projectId] : null;

  useEffect(() => {
    if (!data) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      id="project-modal"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[9995] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="brutalist-box bg-[#F5F5F3] text-[#111111] border-2 border-[#111111] max-w-2xl w-full p-6 sm:p-10 relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="brutalist-box absolute top-4 right-4 px-3 py-1.5 bg-[#111111] text-white font-mono-tech text-xs font-bold hover:bg-[#FF4D00] transition cursor-pointer"
        >
          CLOSE [X]
        </button>
        <div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-2">{data.tag}</div>
        <h3 className="font-monolith text-2xl sm:text-4xl uppercase mb-3 pr-20">{data.title}</h3>
        <div className="font-mono-tech text-xs bg-[#111111] text-[#F5F5F3] px-3 py-2 inline-block mb-6">{data.stack}</div>
        <ul className="space-y-3 text-sm sm:text-base text-[#111111]/85 leading-relaxed list-disc list-inside mb-6">
          {data.details.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a
          href="https://github.com/Surajnairx"
          target="_blank"
          rel="noopener noreferrer"
          className="brutalist-box inline-block px-6 py-3 bg-[#FF4D00] text-white font-mono-tech text-xs font-bold uppercase tracking-widest border border-[#111111] hover:bg-[#111111] transition"
        >
          View on GitHub ↗
        </a>
      </div>
    </div>
  );
}
