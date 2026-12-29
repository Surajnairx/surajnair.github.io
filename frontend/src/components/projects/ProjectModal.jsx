import React, { useEffect, useRef } from "react";
import { projectDetails } from "../../data/projects.js";
export default function ProjectModal({ projectKey, onClose }) {
 const dialog=useRef(null); const p=projectDetails[projectKey];
 useEffect(()=>{ const el=dialog.current; if(!el) return; el.showModal(); return ()=>el.close(); },[]);
 if(!p) return null;
 return <dialog ref={dialog} onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget) onClose();}} className="bg-[#F5F5F3] text-[#111111] border-2 border-[#111111] max-w-2xl w-[90%] p-8 space-y-5 backdrop:bg-black/80">
  <div className="flex items-start justify-between gap-4 border-b border-[#111111] pb-4"><div><div className="font-mono-tech text-xs font-bold text-[#FF4D00] mb-1">{p.tag}</div><h3 className="font-monolith text-2xl sm:text-3xl uppercase">{p.title}</h3></div><button onClick={onClose} aria-label="Close project details" className="px-3 py-1 bg-[#111111] text-white font-mono-tech text-xs font-bold hover:bg-[#FF4D00]">✕</button></div>
  <div className="font-mono-tech text-xs font-semibold text-[#111111]/70">{p.stack}</div>
  <ul className="space-y-2 text-sm sm:text-base list-disc list-inside leading-relaxed">{p.bullets.map(b=><li key={b}>{b}</li>)}</ul>
  <div className="pt-4 border-t border-[#111111] flex justify-end"><a href="https://github.com/Surajnairx" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-[#FF4D00] text-white font-mono-tech text-xs font-bold uppercase hover:bg-[#111111]">View on GitHub →</a></div>
 </dialog>;
}
