"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { IHK_HERO_CONTENT } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 782px)",
          mobile: "(max-width: 781px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion, desktop } = context.conditions ?? {};
          const els = heroRef.current?.querySelectorAll<HTMLElement>(
            "[data-hero-stagger]"
          );
          if (!els || els.length === 0) return;

          if (reduceMotion) {
            gsap.set(els, { opacity: 1, y: 0 });
            return;
          }

          const tl = gsap.timeline();
          if (bgRef.current) {
            tl.fromTo(
              bgRef.current,
              { scale: 1.07 },
              { scale: 1, duration: 1.6, ease: "power2.out" },
              0
            );
          }

          tl.fromTo(
            els,
            { opacity: 0, y: desktop ? 24 : 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.12
          );
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      data-testid="ihk-hero"
      className="sticky top-0 z-0 -mt-[96px] min-[1080px]:-mt-[104px] flex h-[100svh] min-h-[600px] w-full items-end overflow-hidden bg-[#1C140D]"
    >
      {/* Full-Bleed Editorial Dry Fruits Visual */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={bgRef}
        src={IHK_HERO_CONTENT.backgroundImage}
        alt={IHK_HERO_CONTENT.backgroundAlt}
        width={1920}
        height={1080}
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Deep Espresso Editorial Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(28, 20, 13, 0.56) 0%, rgba(28, 20, 13, 0.2) 38%, rgba(28, 20, 13, 0.88) 100%)",
        }}
      />

      {/* Bottom-Left Editorial Overlay Card */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[20px] min-[600px]:px-[var(--wh-root-padding)] pb-[40px] min-[600px]:pb-[56px] min-[1080px]:pb-[72px] pt-[144px]">
        <div className="max-w-[740px]">
          <p
            data-hero-stagger
            className="font-nord m-0 mb-[14px] text-[10px] min-[600px]:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C88A2E]"
          >
            {IHK_HERO_CONTENT.eyebrow}
          </p>

          <h1
            data-hero-stagger
            className="font-instrument-serif m-0 text-[38px] min-[600px]:text-[56px] min-[1080px]:text-[72px] font-normal leading-[1.06] tracking-[0.01em] text-[#FAF7F2]"
          >
            {IHK_HERO_CONTENT.headline}
          </h1>

          <p
            data-hero-stagger
            className="font-instrument-sans m-0 mt-[18px] max-w-[600px] text-[15px] min-[600px]:text-[17px] leading-[1.6] text-[#FAF7F2]/90"
          >
            {IHK_HERO_CONTENT.subcopy}
          </p>

          <div
            data-hero-stagger
            className="mt-[28px] flex flex-wrap items-center gap-[12px] min-[600px]:gap-[16px]"
          >
            <Link
              href={IHK_HERO_CONTENT.primaryCta.href}
              data-testid="ihk-hero-explore"
              className="inline-flex h-[48px] items-center justify-center bg-[#C88A2E] px-[24px] font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C140D] no-underline transition-colors duration-200 hover:bg-[#B37722] hover:text-[#FAF7F2]"
            >
              {IHK_HERO_CONTENT.primaryCta.label}
            </Link>

            <a
              href={IHK_HERO_CONTENT.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ihk-hero-whatsapp"
              className="inline-flex h-[48px] items-center justify-center border border-[#FAF7F2]/65 bg-[#1C140D]/55 px-[24px] font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] no-underline backdrop-blur-xs transition-colors duration-200 hover:border-[#C88A2E] hover:bg-[#C88A2E] hover:text-[#1C140D]"
            >
              {IHK_HERO_CONTENT.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
