
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CalendarDays,
  GraduationCap,
  ClipboardList,
  FileText,
  Plus,
  BookOpen,
} from "lucide-react";
import Slide1 from "../slides/Slide1";
import Slide2 from "../slides/Slide2";
import Slide3 from "../slides/Slide3";
import Slide4 from "../slides/Slide4";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".panel");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () =>
            "+=" +
            (containerRef.current!.scrollWidth - window.innerWidth),
        },
      });

      // counter
      gsap.utils.toArray<HTMLElement>(".counter").forEach((el) => {
        const target = Number(el.getAttribute("data-target"));

        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            duration: 1.5,
            ease: "power1.out",
            snap: { innerText: 1 },
            onUpdate: function () {
              const value = Math.floor((this.targets()[0] as any).innerText);
              el.innerText = String(value).padStart(2, "0");
            },
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert(); // ✅ yahi hona chahiye
  }, []); // ✅ yahi close hona chahiye

  // ✅ RETURN FUNCTION KE ANDAR HAI
  return (
    

  <section ref={containerRef} className="relative bg-[#0b0b0f] text-white">

    {/* Glow */}
    <div className="absolute left-0 top-0 w-full h-full bg-[radial-gradient(circle_at_left,rgba(168,85,247,0.2),transparent_40%)] pointer-events-none"></div>
 <div className="absolute top-[200px] left-0 w-full h-[1px] bg-white/10 z-20"></div>

    <div className="flex w-[400%]">

      {/* ================= SLIDE 1 ================= */}
      <Slide1/>

      {/* ================= SLIDE 2 ================= */}
      <Slide2/>

      {/* ================= SLIDE 3 ================= */}
      <Slide3/>

      {/* ================= SLIDE 4 ================= */}
      <Slide4/>
      {/* ================= SLIDE 4 ================= */}

    </div>
    
  </section>
  );
}