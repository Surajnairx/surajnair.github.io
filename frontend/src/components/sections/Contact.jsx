import React, { useState } from "react";
import { sendContact } from "../../services/contact.js";
export default function Contact({ showToast }) {
 const [sending,setSending] = useState(false);
 async function handleSubmit(e) {
  e.preventDefault(); if(sending) return;
  const form=e.currentTarget; const data=Object.fromEntries(new FormData(form));
  setSending(true);
  try { await sendContact(data); form.reset(); showToast("✓ MESSAGE SENT — THANK YOU FOR REACHING OUT."); }
  catch { showToast("Unable to send message. Please try again."); }
  finally { setSending(false); }
 }
 async function copyEmail() { try { await navigator.clipboard.writeText("surajnair9698@gmail.com"); showToast("✓ EMAIL COPIED"); } catch { showToast("Could not copy email."); } }
 return (<footer id="contact" className="bg-[#111111] text-[#F5F5F3] border-t-4 border-[#FF4D00]">
<div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-24">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
<div className="lg:col-span-6 space-y-8">
<div>
<div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-3">// 05. CONTACT</div>
<h2 className="font-monolith text-4xl sm:text-6xl uppercase leading-[0.95]">
              Let's Build<br /><span className="text-[#FF4D00]">Something Real.</span>
</h2>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/20 pt-8 font-mono-tech text-xs">
<div>
<div className="text-[#FF4D00] font-bold mb-2">LOCATION</div>
<p className="text-white/80 leading-relaxed">
                Pune, Maharashtra,<br />India
              </p>
</div>
<div>
<div className="text-[#FF4D00] font-bold mb-2">DIRECT CHANNELS</div>
<div className="space-y-1.5 text-white/85">
<div>TEL: <a href="tel:+919405236549" className="hover:text-[#FF4D00]">+91 9405236549</a></div>
<div>EML: <a href="mailto:surajnair9698@gmail.com" className="text-[#FF4D00] hover:underline">surajnair9698@gmail.com</a></div>
<div>GH: <a href="https://github.com/Surajnairx" target="_blank" rel="noopener" className="hover:text-[#FF4D00]">github.com/Surajnairx</a></div>
</div>
<button onClick={copyEmail} className="mt-4 brutalist-box px-3 py-1.5 border border-white/30 text-[10px] font-bold uppercase hover:bg-[#FF4D00] hover:border-[#FF4D00] transition cursor-target" data-cursor="COPY">
                Copy Email Address
              </button>
</div>
</div>
</div>
<div className="lg:col-span-6">
<form onSubmit={handleSubmit} className="border border-white/25 bg-[#18191C] p-6 sm:p-10 space-y-5">
<div className="font-mono-tech text-xs font-bold tracking-widest text-[#FF4D00] border-b border-white/15 pb-3">
              SEND A MESSAGE
            </div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5" htmlFor="name">Name *</label>
<input type="text" required placeholder="Your name" className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]" name="name" id="name" />
</div>
<div>
<label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5" htmlFor="email">Email *</label>
<input type="email" required placeholder="you@company.com" className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]" name="email" id="email" />
</div>
</div>
<div>
<label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5" htmlFor="message">Message *</label>
<textarea required rows="4" placeholder="Role, project idea, or collaboration..." className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]" name="message" id="message"></textarea>
</div>
<button type="submit" disabled={sending} className="brutalist-box w-full py-4 bg-[#FF4D00] text-white font-mono-tech text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#111111] transition cursor-target" data-cursor="SUBMIT">
              Send Message →
            </button>
</form>
</div>
</div>
<div className="mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-[11px] text-white/45">
<span>© 2026 SURAJ NAIR. ALL RIGHTS RESERVED.</span>
<span>FULL STACK (MERN / NEXT.JS) & AI/LLM ENGINEER</span>
</div>
</div>
</footer>);
}
