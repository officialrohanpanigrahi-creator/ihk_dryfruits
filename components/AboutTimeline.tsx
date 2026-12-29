"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IhkAboutTimelineStep } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AboutTimelineProps {
  heading: string;
  items: readonly IhkAboutTimelineStep[];
  testId?: string;
  minCardHeight?: number;
}

export default function AboutTimeline({
  heading,
  items,
  testId = "ihk-about-timeline",
  minCardHeight = 520,
}: AboutTimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
          const cards = sectionRef.current?.querySelectorAll<HTMLElement>(
            "[data-timeline-card]"
          );
          if (!cards || cards.length === 0) return;

          if (reduceMotion) {
            gsap.set(cards, { opacity: 1, y: 0 });
            return;
          }

          gsap.fromTo(
            cards,
            { opacity: 0.4, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      );
    },
    { scope: sectionRef }
  );

  const goToIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, nextIdx));
    setActiveIndex(clamped);

    const track = trackRef.current;
    if (!track) return;
    const cardEl =
      track.querySelectorAll<HTMLElement>("[data-timeline-card]")[clamped];
    if (!cardEl) return;

    const targetLeft = Math.max(
      0,
      Math.min(track.scrollWidth - track.clientWidth, cardEl.offsetLeft - 20)
    );
    gsap.to(track, {
      scrollLeft: targetLeft,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      data-testid={testId}
      className="mx-auto mt-[30px] w-full max-w-[1200px] max-[1279px]:px-[16px] min-[600px]:max-[1279px]:px-[var(--wh-root-padding)]"
    >
      <h2 className="font-instrument-serif m-0 text-center text-[30px] min-[782px]:text-[38.008px] font-normal leading-[1.18] tracking-[0.76px] text-[#1C140D]">
        {heading}
      </h2>

      {/* Editorial Horizontal Stage Timeline Surface */}
      <div className="relative mt-[30px] w-full bg-[#FAF7F2] py-[20px] px-[4px] min-[782px]:px-[20px]">
        <div className="relative">
          <button
            type="button"
            aria-label={`Previous ${heading} item`}
            disabled={activeIndex === 0}
            onClick={() => goToIndex(activeIndex - 1)}
            className="hidden min-[782px]:flex absolute -left-[12px] top-[240px] z-10 h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D] shadow-sm transition-[opacity,background-color] duration-150 hover:bg-[#F2ECE1] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15.41 7.41L14 6L8 12L14 18L15.41 16.59L10.83 12L15.41 7.41Z"
                fill="currentColor"
              />
            </svg>
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar overflow-x-auto scroll-smooth pb-[8px]"
          >
            <div className="relative w-max">
              {/* Step Cards Row */}
              <div className="flex gap-[20px]">
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <article
                      key={item.id}
                      data-timeline-card
                      onClick={() => goToIndex(idx)}
                      style={{ minHeight: `${minCardHeight}px` }}
                      className={`flex w-[290px] min-[600px]:w-[320px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[8px] border bg-[#F2ECE1] transition-colors duration-200 ${
                        isActive
                          ? "border-[#C88A2E]"
                          : "border-[#E4D9C8] hover:border-[#C88A2E]/60"
                      }`}
                    >
                      <div className="h-[211.33px] w-full shrink-0 overflow-hidden bg-[#E4D9C8]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.localSrc}
                          alt={item.title}
                          width={318}
                          height={211}
                          loading="eager"
                          className="block h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-[24px]">
                        <span className="font-nord text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4A6B4D]">
                          {item.eyebrow}
                        </span>
                        <h3 className="font-instrument-serif m-0 mt-[6px] text-[24px] font-normal leading-[1.2] text-[#1C140D]">
                          {item.title}
                        </h3>
                        <p className="font-instrument-sans m-0 mt-[12px] text-[15px] font-normal leading-[1.58] text-[#1C140D]/85">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Bottom Aligned Marker Dots + Step Titles */}
              <div className="relative mt-[28px] flex gap-[20px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[145px] min-[600px]:left-[160px] right-[145px] min-[600px]:right-[160px] top-[14px] h-[2px] bg-[#E4D9C8]"
                />
                {items.map((item, idx) => {
                  const isCompleted = idx <= activeIndex;
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={`${item.id}-marker`}
                      type="button"
                      aria-pressed={isCurrent}
                      onClick={() => goToIndex(idx)}
                      className="relative flex w-[290px] min-[600px]:w-[320px] shrink-0 cursor-pointer flex-col items-center gap-[10px] border-0 bg-transparent p-0 text-center"
                    >
                      <span
                        className={`h-[28px] w-[28px] rounded-full border-2 transition-colors duration-200 ${
                          isCurrent
                            ? "border-[#1C140D] bg-[#C88A2E]"
                            : isCompleted
                              ? "border-[#4A6B4D] bg-[#4A6B4D]"
                              : "border-[#E4D9C8] bg-[#FAF7F2] hover:border-[#C88A2E]"
                        }`}
                      />
                      <span
                        className={`font-instrument-sans text-[13.5px] font-semibold leading-[19px] ${
                          isCurrent ? "text-[#1C140D]" : "text-[#6B5D50]"
                        }`}
                      >
                        {item.markerTitle || item.markerLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label={`Next ${heading} item`}
            disabled={activeIndex === items.length - 1}
            onClick={() => goToIndex(activeIndex + 1)}
            className="hidden min-[782px]:flex absolute -right-[12px] top-[240px] z-10 h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D] shadow-sm transition-[opacity,background-color] duration-150 hover:bg-[#F2ECE1] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8.59 16.59L10 18L16 12L10 6L8.59 7.41L13.17 12L8.59 16.59Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
