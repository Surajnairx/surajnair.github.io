import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor || !label || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let posX = mouseX;
    let posY = mouseY;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const tick = () => {
      posX += (mouseX - posX) * 0.16;
      posY += (mouseY - posY) * 0.16;
      gsap.set(cursor, { x: posX, y: posY });
    };

    const onOver = (e) => {
      const target = e.target.closest(".cursor-target");
      if (!target) return;
      label.textContent = target.dataset.cursor || "EXPLORE";
      cursor.classList.add("is-expanded");
    };

    const onOut = (e) => {
      const target = e.target.closest(".cursor-target");
      if (!target) return;
      cursor.classList.remove("is-expanded");
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div id="custom-cursor" ref={cursorRef} aria-hidden="true">
      <span id="cursor-label" ref={labelRef}>EXPLORE</span>
    </div>
  );
}
