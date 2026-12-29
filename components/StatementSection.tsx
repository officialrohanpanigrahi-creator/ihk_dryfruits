"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  IHK_STATEMENT_AUTHOR,
  IHK_STATEMENT_PARAGRAPHS,
} from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sigGroupRef = useRef<HTMLDivElement>(null);
  const sigPathMainRef = useRef<SVGPathElement>(null);
  const sigPathAccentRef = useRef<SVGPathElement>(null);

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
          const paragraphs = sectionRef.current?.querySelectorAll<HTMLElement>(
            "[data-statement-p]"
          );

          if (paragraphs && paragraphs.length > 0) {
            if (reduceMotion) {
              gsap.set(paragraphs, { opacity: 1, y: 0 });
            } else {
              paragraphs.forEach((p, idx) => {
                gsap.fromTo(
                  p,
                  { opacity: 0, y: 18 },
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.72,
                    delay: idx * 0.04,
                    ease: "power2.out",
                    scrollTrigger: {
                      trigger: p,
                      start: "top 86%",
                      once: true,
                    },
                  }
                );
              });
            }
          }

          if (sigGroupRef.current) {
            if (reduceMotion) {
              gsap.set(sigGroupRef.current, { opacity: 1, y: 0 });
            } else {
              gsap.fromTo(
                sigGroupRef.current,
                { opacity: 0, y: 16 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: sigGroupRef.current,
                    start: "top 88%",
                    once: true,
                  },
                }
              );
            }
          }

          // Smooth auto-drawing calligraphic vector signature animation
          const paths = [sigPathMainRef.current, sigPathAccentRef.current].filter(
            (p): p is SVGPathElement => p !== null
          );
          paths.forEach((path, idx) => {
            const length = path.getTotalLength();
            if (reduceMotion) {
              gsap.set(path, { strokeDasharray: length, strokeDashoffset: 0 });
              return;
            }
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
            gsap.to(path, {
              strokeDashoffset: 0,
              duration: idx === 0 ? 1.55 : 0.7,
              delay: idx === 0 ? 0.1 : 1.15,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: sigGroupRef.current,
                start: "top 86%",
                once: true,
              },
            });
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-testid="ihk-statement-section"
      className="relative z-10 w-full bg-[#FAF7F2] text-[#1C140D]"
    >
      {/* Editorial Ivory Curtain Container matching White House 4-paragraph rhythm */}
      <div className="mx-auto max-w-[780px] px-[20px] min-[600px]:px-[32px] py-[80px] min-[782px]:py-[112px]">
        <div className="space-y-[26px]">
          {IHK_STATEMENT_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={`ihk-stmt-${index}`}
              data-statement-p
              className="font-instrument-sans m-0 text-left min-[600px]:text-justify text-[15px] min-[782px]:text-[16.5px] font-normal leading-[1.72] tracking-[0.01em] text-[#1C140D]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Author Attribution + Auto-Drawing Calligraphic Signature SVG */}
        <div
          ref={sigGroupRef}
          data-testid="ihk-statement-signature"
          className="mt-[48px] border-t border-[#E4D9C8] pt-[32px] text-center"
        >
          <p className="font-nord m-0 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1C140D]">
            {IHK_STATEMENT_AUTHOR.title}
          </p>
          <p className="font-instrument-sans m-0 mt-[6px] text-[13.5px] text-[#6B5D50]">
            {IHK_STATEMENT_AUTHOR.subtitle}
          </p>

          {/* Animated SVG Calligraphic Brand Signature (replaces /wh/signature.gif) */}
          <div className="mt-[22px] flex justify-center">
            <svg
              width="250"
              height="68"
              viewBox="0 0 250 68"
              fill="none"
              aria-label="IHK Dryfruits handwritten signature mark"
              className="h-[64px] w-auto text-[#1C140D]"
            >
              <path
                ref={sigPathMainRef}
                d="M18 46 C22 24, 28 16, 26 44 M38 20 C35 34, 34 45, 34 48 M36 33 C44 33, 52 31, 57 30 M59 18 C56 32, 54 44, 54 48 M72 17 C69 32, 67 43, 68 48 M89 19 C78 27, 71 33, 69 35 C76 38, 84 44, 92 46 M108 26 C113 18, 122 18, 124 27 C126 37, 117 47, 106 45 C115 39, 128 33, 138 35 C144 36, 146 43, 142 46 C138 48, 134 43, 139 38 C147 32, 156 31, 161 36 C165 40, 160 47, 154 45 C159 38, 168 33, 176 34 C180 35, 181 42, 178 46 C183 37, 192 22, 198 16 C195 29, 192 44, 192 50 C197 41, 206 33, 214 35 C220 36, 222 44, 229 41 C234 39, 238 35, 241 32"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={sigPathAccentRef}
                d="M22 57 C88 51, 164 51, 236 56"
                stroke="#C88A2E"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
