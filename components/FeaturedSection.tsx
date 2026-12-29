"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { IHK_FEATURED_COLLECTIONS } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FeaturedSection() {
  const containerRef = useRef<HTMLElement>(null);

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
          const panels = containerRef.current?.querySelectorAll<HTMLElement>(
            "[data-featured-panel]"
          );
          if (!panels || panels.length === 0) return;

          if (reduceMotion) {
            gsap.set(panels, { opacity: 1, y: 0 });
            return;
          }

          panels.forEach((panel, idx) => {
            gsap.fromTo(
              panel,
              { opacity: 0.72, y: desktop ? 26 : 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                delay: (idx % 2) * 0.05,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: panel,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      data-testid="ihk-featured-collections"
      className="relative z-10 w-full bg-[#1C140D]"
    >
      {/* 5 Full-Bleed Interactive Collection Panels matching White House 5-panel rhythm */}
      <div className="flex w-full flex-col divide-y divide-[#FAF7F2]/15">
        {IHK_FEATURED_COLLECTIONS.map((panel, idx) => (
          <Link
            key={panel.id}
            href={panel.href}
            data-featured-panel
            data-testid={`ihk-featured-card-${idx}`}
            className="group relative flex h-[280px] min-[600px]:h-[380px] min-[1080px]:h-[480px] w-full items-end overflow-hidden text-[#FAF7F2] no-underline"
          >
            {/* Full-Bleed IHK Photograph with Smooth Hover Zoom */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={panel.image}
              alt={panel.alt}
              width={1920}
              height={1080}
              loading={idx < 2 ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />

            {/* Espresso Vignette Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
              style={{
                background:
                  "linear-gradient(180deg, rgba(28, 20, 13, 0.25) 0%, rgba(28, 20, 13, 0.45) 50%, rgba(28, 20, 13, 0.88) 100%)",
              }}
            />

            {/* Bottom Content Overlay matching White House right/left editorial label cadence */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col min-[782px]:flex-row items-start min-[782px]:items-end justify-between gap-[14px] px-[20px] min-[600px]:px-[var(--wh-root-padding)] pb-[28px] min-[782px]:pb-[42px]">
              <div className="max-w-[540px]">
                <span className="font-nord mb-[8px] inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C88A2E]">
                  Collection 0{idx + 1}
                </span>
                <p className="font-instrument-sans m-0 text-[14.5px] min-[600px]:text-[16px] leading-[1.5] text-[#FAF7F2]/85">
                  {panel.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-[14px]">
                <h2 className="font-instrument-serif m-0 text-[28px] min-[600px]:text-[40px] min-[1080px]:text-[52px] font-normal leading-[1.08] tracking-[0.01em] text-[#FAF7F2] transition-colors duration-200 group-hover:text-[#C88A2E]">
                  {panel.label}
                </h2>
                <span
                  aria-hidden="true"
                  className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[#FAF7F2]/40 text-[#FAF7F2] transition-all duration-300 group-hover:translate-x-[4px] group-hover:border-[#C88A2E] group-hover:bg-[#C88A2E] group-hover:text-[#1C140D]"
                >
                  →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
