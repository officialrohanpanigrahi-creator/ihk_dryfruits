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
  const sigStrokeRefs = useRef<(SVGPathElement | null)[]>([]);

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
          const { reduceMotion } = context.conditions ?? {};
          const paragraphs = sectionRef.current?.querySelectorAll<HTMLElement>(
            "[data-statement-p]"
          );
          const sigGroup = sigGroupRef.current;
          const paths = sigStrokeRefs.current.filter(
            (p): p is SVGPathElement => p !== null
          );

          // Pre-measure every calligraphic SVG stroke
          paths.forEach((path) => {
            const len = path.getTotalLength();
            gsap.set(path, {
              strokeDasharray: len,
              strokeDashoffset: reduceMotion ? 0 : len,
            });
          });

          if (paragraphs && paragraphs.length > 0) {
            if (reduceMotion) {
              gsap.set(paragraphs, { opacity: 1, y: 0 });
            } else {
              paragraphs.forEach((p, idx) => {
                gsap.fromTo(
                  p,
                  { opacity: 0.25, y: 18 },
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.68,
                    delay: idx * 0.04,
                    ease: "power2.out",
                    scrollTrigger: {
                      trigger: p,
                      start: "top 90%",
                      once: true,
                    },
                  }
                );
              });
            }
          }

          if (sigGroup) {
            if (reduceMotion) {
              gsap.set(sigGroup, { opacity: 1, y: 0 });
            } else {
              gsap.fromTo(
                sigGroup,
                { opacity: 0.2, y: 14 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.55,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: sigGroup,
                    start: "top 90%",
                    once: true,
                  },
                }
              );
            }
          }

          if (!reduceMotion && sigGroup && paths.length > 0) {
            const sigTl = gsap.timeline({
              scrollTrigger: {
                trigger: sigGroup,
                start: "top 88%",
                once: true,
              },
            });
            paths.forEach((path, sIdx) => {
              sigTl.to(
                path,
                {
                  strokeDashoffset: 0,
                  duration: sIdx === paths.length - 1 ? 0.55 : 0.42,
                  ease: "power2.inOut",
                },
                sIdx * 0.2
              );
            });
          }

          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        }
      );

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-testid="ihk-statement-section"
      className="relative z-10 w-full bg-[#FAF7F2] text-[#1C140D] shadow-[0_-24px_60px_rgba(28,20,13,0.35)]"
    >
      {/* Full Cream Ivory Curtain rising directly over the sticky Hero background */}
      <div className="mx-auto w-full max-w-[780px] px-[20px] min-[600px]:px-[32px] pt-[128px] min-[782px]:pt-[156px] pb-[72px] min-[782px]:pb-[104px]">
        <div className="space-y-[22px] min-[782px]:space-y-[26px]">
          {IHK_STATEMENT_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={`ihk-stmt-${index}`}
              data-statement-p
              className="font-instrument-sans m-0 text-left min-[600px]:text-justify text-[15px] min-[782px]:text-[16.5px] font-normal leading-[1.7] tracking-[0.01em] text-[#1C140D]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Auto-Drawing Calligraphic SVG Signature above attribution */}
        <div
          ref={sigGroupRef}
          data-testid="ihk-statement-signature"
          className="mt-[44px] border-t border-[#E4D9C8] pt-[28px] text-center"
        >
          <div className="flex justify-center">
            <svg
              width="290"
              height="74"
              viewBox="0 0 290 74"
              fill="none"
              aria-label="IHK Dryfruits calligraphic SVG signature"
              className="h-[58px] min-[782px]:h-[68px] w-auto text-[#1C140D]"
            >
              <path
                ref={(el) => {
                  sigStrokeRefs.current[0] = el;
                }}
                data-sig-stroke="0"
                d="M20 46 C23 26, 29 14, 27 45"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={(el) => {
                  sigStrokeRefs.current[1] = el;
                }}
                data-sig-stroke="1"
                d="M41 18 C38 32, 36 44, 37 47 M39 32 C47 32, 54 30, 61 29 M63 16 C60 30, 58 43, 59 47"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={(el) => {
                  sigStrokeRefs.current[2] = el;
                }}
                data-sig-stroke="2"
                d="M76 16 C73 30, 71 42, 72 47 M94 18 C83 26, 75 32, 73 34 C81 37, 90 43, 98 46"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={(el) => {
                  sigStrokeRefs.current[3] = el;
                }}
                data-sig-stroke="3"
                d="M118 20 C115 32, 113 43, 114 46 C125 46, 134 38, 133 27 C132 18, 122 18, 115 26 C122 39, 136 37, 145 31 C150 28, 152 38, 147 45 C144 48, 141 43, 147 37 C154 31, 162 32, 166 37 C168 41, 164 47, 159 45 C164 38, 173 30, 179 20 C175 32, 173 45, 174 52 C179 41, 188 33, 196 35 C202 36, 204 44, 211 40 C216 37, 222 25, 226 17 C222 31, 220 43, 221 47 C227 44, 234 37, 240 35 C246 34, 247 43, 242 46 C238 48, 235 43, 241 38 C248 33, 257 32, 265 38"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={(el) => {
                  sigStrokeRefs.current[4] = el;
                }}
                data-sig-stroke="4"
                d="M20 58 C96 51, 188 51, 270 57"
                stroke="#C88A2E"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="font-nord m-0 mt-[14px] text-[10.5px] min-[782px]:text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#1C140D]">
            {IHK_STATEMENT_AUTHOR.subtitle.split(" · ")[0]} ·{" "}
            {IHK_STATEMENT_AUTHOR.title.split(" — ")[1] ?? "Chandrasekharpur, Bhubaneswar"}
          </p>
        </div>
      </div>
    </section>
  );
}
