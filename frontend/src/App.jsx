import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MetricsSection from "./components/MetricsSection";
import MernSection from "./components/MernSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceDeck from "./components/ExperienceDeck";
import FooterContact from "./components/FooterContact";
import ProjectModal from "./components/ProjectModal";
import Toast from "./components/Toast";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState({ message: "✓ ACTION COMPLETED.", visible: false });
  const toastTimer = useRef(null);

  const showToast = (message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3600);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pctEl = document.getElementById("preloader-pct");
      const counter = { val: 0 };

      gsap
        .timeline()
        .to(counter, {
          val: 100,
          duration: 1.05,
          ease: "power2.inOut",
          onUpdate: () => {
            if (pctEl) pctEl.textContent = String(Math.floor(counter.val)).padStart(2, "0") + "%";
          }
        })
        .to("#preloader-title", { y: "-110%", duration: 0.55, ease: "power3.in" })
        .to("#preloader", {
          yPercent: -100,
          duration: 0.75,
          ease: "power4.inOut",
          onComplete: () => {
            const el = document.getElementById("preloader");
            if (el) el.style.display = "none";
          }
        })
        .to(".line-inner", { y: "0%", duration: 0.85, stagger: 0.11, ease: "power4.out" }, "-=0.35");

      document.querySelectorAll(".kinetic-counter").forEach((el) => {
        const target = parseFloat(el.dataset.target);
        const decimals = parseInt(el.dataset.decimals, 10) || 0;
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: "#metrics", start: "top 80%", once: true },
          onUpdate: () => {
            el.textContent = decimals > 0 ? obj.val.toFixed(decimals) : Math.floor(obj.val).toLocaleString();
          }
        });
      });

      document.querySelectorAll(".shutter-curtain").forEach((curtain) => {
        gsap.to(curtain, {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.15,
          ease: "power4.inOut",
          scrollTrigger: { trigger: curtain, start: "top 85%", once: true }
        });
      });

      const cards = gsap.utils.toArray(".stack-card");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top 75%", end: "top 20%", scrub: true }
        });
      });

      const marquee = document.getElementById("velocity-marquee");
      const clampSkew = gsap.utils.clamp(-8, 8);
      ScrollTrigger.create({
        onUpdate: (self) => {
          const skew = clampSkew(self.getVelocity() / -350);
          gsap.to(marquee, { skewX: skew, duration: 0.25, ease: "power2.out", overwrite: true });
        }
      });
    });

    return () => {
      clearTimeout(toastTimer.current);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <MetricsSection />
        <MernSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceDeck />
      </main>
      <FooterContact onToast={showToast} />
      <ProjectModal projectId={selectedProject} onClose={() => setSelectedProject(null)} />
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
