"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { IHK_CONTACT_PULLQUOTE } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ContactHeaderProps {
  title?: string;
  quote?: string;
  cite?: string;
}

export default function ContactHeader({
  title = "Contact Us",
  quote = IHK_CONTACT_PULLQUOTE.quote,
  cite = IHK_CONTACT_PULLQUOTE.cite,
}: ContactHeaderProps) {
  const headerWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          all: "(min-width: 0px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          const headline = headerWrapRef.current?.querySelector("h1");
          if (headline) {
            gsap.fromTo(
              headline,
              { opacity: 0.4, y: 12 },
              { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
            );
          }
        }
      );
    },
    { scope: headerWrapRef }
  );

  return (
    <div ref={headerWrapRef} className="bg-[#FAF7F2] text-[#1C140D]">
      {/* Full-Bleed Deep Roasted Espresso Topper */}
      <section
        data-testid="ihk-contact-header-topper"
        className="relative mb-[64px] w-full px-[16px] min-[600px]:px-[var(--wh-root-padding)] pt-[44px] pb-[44px] min-[600px]:pt-[56px] min-[600px]:pb-[48px] min-[1080px]:pt-[64px] min-[1080px]:pb-[48px] text-[#FAF7F2]"
        style={{
          backgroundColor: "#1C140D",
          backgroundImage: "linear-gradient(0deg, #1C140D 24.28%, #2B1F14 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1080px] text-center">
          <p className="font-nord m-0 mb-[10px] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C88A2E]">
            Retail & Corporate Gifting Desk · Bhubaneswar
          </p>
          <h1 className="font-instrument-serif m-0 text-center text-[45.1875px] min-[600px]:text-[62.512px] min-[1200px]:text-[82.04px] font-normal leading-[1.08] tracking-[1.2px] text-[#FAF7F2]">
            {title}
          </h1>
        </div>
      </section>

      {/* Editorial Pullquote */}
      <figure
        data-testid="ihk-contact-pullquote"
        className="mx-auto my-0 w-full max-w-[782px] max-[830px]:px-[16px] p-0"
      >
        <blockquote className="m-0 border-b border-[#E4D9C8] py-[32px] text-left text-[#1C140D]">
          <p className="font-instrument-sans m-0 mb-[24px] text-[21px] min-[782px]:text-[26px] font-normal leading-[1.55] tracking-[0.2px] text-[#1C140D]">
            {quote}
          </p>
          <cite className="font-nord block text-[11px] font-semibold not-italic uppercase leading-[1.3] tracking-[0.18em] text-[#4A6B4D]">
            {cite}
          </cite>
        </blockquote>
      </figure>
    </div>
  );
}
