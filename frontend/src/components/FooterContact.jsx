import React, { useState } from "react";
import { submitInquiry } from "../services/api";

export default function FooterContact({ onToast }) {
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    inquiryType: "Full Stack / MERN Role",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("surajnair9698@gmail.com");
    } catch {
      const temp = document.createElement("textarea");
      temp.value = "surajnair9698@gmail.com";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    onToast("✓ EMAIL COPIED: surajnair9698@gmail.com");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitInquiry(form);
      onToast("✓ INQUIRY SENT — SURAJ NAIR WILL RESPOND SHORTLY.");
      setForm({
        fullName: "",
        company: "",
        email: "",
        inquiryType: "Full Stack / MERN Role",
        message: ""
      });
    } catch (err) {
      onToast(`✕ ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#111111] text-[#F5F5F3] border-t-4 border-[#FF4D00]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="font-mono-tech text-xs text-[#FF4D00] font-bold tracking-widest mb-3">// 05. CONTACT &amp; HIRING</div>
              <h2 className="font-monolith text-4xl sm:text-6xl uppercase leading-[0.95]">
                Let&apos;s Build<br /><span className="text-[#FF4D00]">What&apos;s Next.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/20 pt-8 font-mono-tech text-xs">
              <div>
                <div className="text-[#FF4D00] font-bold mb-2">DIRECT CONTACT</div>
                <div className="space-y-2 text-white/85">
                  <div>LOC: Pune, Maharashtra, India</div>
                  <div>MOB: <a href="tel:+919405236549" className="hover:text-[#FF4D00]">+91 9405236549</a></div>
                  <div>EML: <a href="mailto:surajnair9698@gmail.com" className="text-[#FF4D00] hover:underline">surajnair9698@gmail.com</a></div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="brutalist-box px-3.5 py-2 border border-[#FF4D00] text-[#FF4D00] font-bold uppercase tracking-wider hover:bg-[#FF4D00] hover:text-white transition cursor-target"
                      data-cursor="COPY EMAIL"
                    >
                      Copy Email Address
                    </button>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-[#FF4D00] font-bold mb-2">PROFILES &amp; CODE</div>
                <div className="space-y-2 text-white/85">
                  <div><a href="https://github.com/Surajnairx" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#FF4D00]">github.com/Surajnairx ↗</a></div>
                  <div><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#FF4D00]">LinkedIn Profile ↗</a></div>
                  <div className="pt-2 text-white/50 leading-relaxed">
                    Open to Full Stack (MERN / Next.js) &amp; AI/LLM Engineering roles.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} className="border border-white/25 bg-[#18191C] p-6 sm:p-10 space-y-5">
              <div className="font-mono-tech text-xs font-bold tracking-widest text-[#FF4D00] border-b border-white/15 pb-3">
                PROPOSAL / HIRING INQUIRY
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your name"
                    className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5">Company / Team</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Organization"
                    className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5">Inquiry Type</label>
                  <select
                    value={form.inquiryType}
                    onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white focus:outline-none focus:border-[#FF4D00]"
                  >
                    <option>Full Stack / MERN Role</option>
                    <option>AI / LLM Engineering Role</option>
                    <option>Freelance / Project Inquiry</option>
                    <option>General Connect</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] text-white/60 uppercase mb-1.5">Message / Role Details *</label>
                <textarea
                  required
                  rows="3"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share role details, project scope, or timeline..."
                  className="brutalist-box w-full bg-[#111111] border border-white/25 px-3.5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF4D00]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="brutalist-box w-full py-4 bg-[#FF4D00] text-white font-mono-tech text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#111111] disabled:opacity-60 transition cursor-target"
                data-cursor="SUBMIT"
              >
                {submitting ? "Sending..." : "Submit Inquiry →"}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-[11px] text-white/45">
          <span>© 2026 SURAJ NAIR. ALL RIGHTS RESERVED.</span>
          <span>KINETIC MONOLITH • FULL STACK MERN &amp; AI/LLM PORTFOLIO</span>
        </div>
      </div>
    </footer>
  );
}
