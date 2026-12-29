import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export default function AnimationProvider() {
 useLayoutEffect(()=>{
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clean=[];
  const ctx=gsap.context(()=>{
   const loader=document.querySelector("#preloader");
   if(reduced) { if(loader) loader.style.display="none"; gsap.set(".line-inner",{y:0}); return; }
   const pct=document.querySelector("#preloader-pct"); const counter={val:0};
   const tl=gsap.timeline();
   tl.to(counter,{val:100,duration:.9,ease:"power2.inOut",onUpdate:()=>{if(pct) pct.textContent=String(Math.floor(counter.val)).padStart(2,"0")+"%";}})
    .to("#preloader-title",{y:"-110%",duration:.45,ease:"power3.in"})
    .to(loader,{yPercent:-100,duration:.65,ease:"power4.inOut",onComplete:()=>{if(loader) loader.style.display="none";}})
    .to(".line-inner",{y:"0%",duration:.75,stagger:.1,ease:"power4.out"},"-=.3");
   gsap.utils.toArray(".kinetic-counter").forEach(el=>{
    const target=Number(el.dataset.target), decimals=Number(el.dataset.decimals)||0, obj={val:0};
    gsap.to(obj,{val:target,duration:1.6,ease:"power2.out",scrollTrigger:{trigger:"#metrics",start:"top 80%",once:true},onUpdate:()=>{el.textContent=decimals?obj.val.toFixed(decimals):Math.floor(obj.val).toLocaleString();}});
   });
   gsap.utils.toArray(".shutter-curtain").forEach(el=>gsap.to(el,{clipPath:"polygon(0 0, 100% 0, 100% 100%, 0 100%)",duration:1.05,ease:"power4.inOut",scrollTrigger:{trigger:el,start:"top 85%",once:true}}));
   const cards=gsap.utils.toArray(".stack-card"); cards.forEach((el,i)=>{if(i<cards.length-1) gsap.to(el,{scale:.94,opacity:.72,ease:"none",scrollTrigger:{trigger:cards[i+1],start:"top 75%",end:"top 20%",scrub:true}});});
   const marquee=document.querySelector("#velocity-marquee");
   ScrollTrigger.create({onUpdate:self=>gsap.to(marquee,{skewX:gsap.utils.clamp(-8,8,self.getVelocity()/-350),duration:.25,overwrite:true})});
   if(window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cursor=document.querySelector("#custom-cursor"), label=document.querySelector("#cursor-label");
    let x=innerWidth/2,y=innerHeight/2,px=x,py=y;
    const move=e=>{x=e.clientX;y=e.clientY;};
    const tick=()=>{px+=(x-px)*.16;py+=(y-py)*.16;gsap.set(cursor,{x:px,y:py});};
    const enter=e=>{const t=e.target.closest?.(".cursor-target");if(t){label.textContent=t.dataset.cursor||"EXPLORE";cursor.classList.add("is-expanded");}};
    const leave=e=>{if(e.target.closest?.(".cursor-target"))cursor.classList.remove("is-expanded");};
    window.addEventListener("mousemove",move);document.addEventListener("mouseover",enter);document.addEventListener("mouseout",leave);gsap.ticker.add(tick);
    clean.push(()=>{window.removeEventListener("mousemove",move);document.removeEventListener("mouseover",enter);document.removeEventListener("mouseout",leave);gsap.ticker.remove(tick);});
   }
  });
  return ()=>{clean.forEach(fn=>fn());ctx.revert();};
 },[]);
 return null;
}
