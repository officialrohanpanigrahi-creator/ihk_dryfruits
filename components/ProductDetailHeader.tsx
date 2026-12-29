"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProductDetailHeaderProps {
  eyebrowLabel?: string;
  eyebrowHref?: string;
  originBadge?: string;
  title: string;
}

export default function ProductDetailHeader({
  eyebrowLabel = "Back to IHK Catalog",
  eyebrowHref = "/gallery",
  originBadge = "Direct UAE Import • Grade A",
  title,
}: ProductDetailHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);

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
          const headline = headerRef.current?.querySelector("h1");
          if (!headline || reduceMotion) return;

          gsap.fromTo(
            headline,
            { opacity: 0.35, y: 12 },
            { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }
          );
        }
      );
    },
    { scope: headerRef }
  );

  return (
    <section
      ref={headerRef}
      data-testid="ihk-product-header"
      className="relative mb-[56px] w-full px-[16px] min-[600px]:px-[var(--wh-root-padding)] pt-[44px] pb-[44px] min-[600px]:pt-[56px] min-[600px]:pb-[48px] min-[1080px]:pt-[64px] min-[1080px]:pb-[48px] text-[#FAF7F2]"
      style={{
        backgroundColor: "#1C140D",
        backgroundImage: "linear-gradient(0deg, #1C140D 24.28%, #2B1F14 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1080px] text-center">
        <div className="flex flex-wrap items-center justify-center gap-[12px]">
          <Link
            href={eyebrowHref.startsWith("/") ? eyebrowHref : "/gallery"}
            className="font-nord inline-flex items-center gap-[8px] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/85 no-underline transition-colors hover:text-[#C88A2E]"
          >
            <span aria-hidden="true">←</span>
            <span>{eyebrowLabel}</span>
          </Link>
          <span className="border border-[#C88A2E]/60 bg-[#C88A2E]/15 px-[12px] py-[4px] font-nord text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C88A2E]">
            {originBadge}
          </span>
        </div>

        <h1 className="font-instrument-serif m-0 mt-[18px] text-balance text-center text-[40px] min-[600px]:text-[58px] min-[1200px]:text-[76px] font-normal leading-[1.08] tracking-[0.02em] text-[#FAF7F2]">
          {title}
        </h1>
      </div>
    </section>
  );
}
