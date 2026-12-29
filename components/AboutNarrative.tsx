"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IhkNarrativeSection } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AboutNarrativeProps {
  sections: readonly IhkNarrativeSection[];
}

export default function AboutNarrative({ sections }: AboutNarrativeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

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
          const blocks = containerRef.current?.querySelectorAll<HTMLElement>(
            "[data-narrative-reveal]"
          );
          if (!blocks || blocks.length === 0) return;

          if (reduceMotion) {
            gsap.set(blocks, { opacity: 1, y: 0 });
            return;
          }

          blocks.forEach((block) => {
            gsap.fromTo(
              block,
              { opacity: 0.4, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: block,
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
    <div
      ref={containerRef}
      data-testid="ihk-about-narrative"
      className="mx-auto mt-[32px] w-full max-w-[782px] max-[830px]:px-[16px] pb-[72px]"
    >
      {sections.map((section) => (
        <section
          key={section.id}
          data-narrative-reveal
          className="mt-[40px] w-full border-t border-[#E4D9C8] pt-[36px]"
        >
          <h2 className="font-instrument-serif m-0 text-[30px] min-[782px]:text-[38.008px] font-normal leading-[1.18] tracking-[0.76px] text-[#1C140D]">
            {section.heading}
          </h2>

          {section.paragraphs.map((text, idx) => (
            <p
              key={`${section.id}-p-${idx}`}
              className="font-instrument-sans m-0 mt-[24px] text-[16px] min-[782px]:text-[18.072px] font-normal leading-[1.6] tracking-[0.2px] text-[#1C140D]"
            >
              {text}
            </p>
          ))}

          {section.bullets && section.bullets.length > 0 && (
            <ul className="font-instrument-sans m-0 mt-[24px] list-disc space-y-[8px] pl-[28px] text-[16px] min-[782px]:text-[17.5px] font-normal leading-[1.6] text-[#1C140D]">
              {section.bullets.map((bullet, idx) => (
                <li key={`${section.id}-li-${idx}`} className="m-0 pl-[6px]">
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
