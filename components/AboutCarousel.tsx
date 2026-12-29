"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IhkCarouselSlide } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AboutCarouselProps {
  heading?: string;
  slides: readonly IhkCarouselSlide[];
}

export default function AboutCarousel({
  heading = "Inside IHK Dryfruits Bhubaneswar",
  slides,
}: AboutCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // GSAP 3D stacked deck & title crossfade matching Swiper cards effect (486ms expo.out)
  useGSAP(
    () => {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isInitial = !hasMountedRef.current;
      const duration = isInitial ? 0 : reduceMotion ? 0.01 : 0.486;

      if (!isInitial && titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: reduceMotion ? 0.01 : 0.35,
            ease: "power2.out",
          }
        );
      }

      const cards =
        deckRef.current?.querySelectorAll<HTMLElement>("[data-carousel-card]");
      if (!cards || cards.length === 0) return;

      cards.forEach((card, idx) => {
        const diff = idx - activeIndex;
        const absDiff = Math.abs(diff);
        const k = Math.min(absDiff, 4);
        const sign = diff > 0 ? 1 : diff < 0 ? -1 : 0;
        const xPercent = sign * (6 * k - 0.75 * k * k);
        const z = -100 * k;
        const rotation = sign * 2 * k;
        const zIndex = slides.length - k;
        const opacity = absDiff <= 4 ? 1 : 0;

        const props: gsap.TweenVars = {
          xPercent,
          z,
          rotation,
          scale: 1,
          opacity,
          zIndex,
          transformPerspective: 1200,
          transformOrigin: "center center",
        };

        if (isInitial) {
          gsap.set(card, props);
        } else {
          gsap.to(card, {
            ...props,
            duration,
            ease: "expo.out",
            overwrite: "auto",
          });
        }
      });

      hasMountedRef.current = true;
    },
    { scope: rootRef, dependencies: [activeIndex, slides.length], revertOnUpdate: false }
  );

  const canPrev = activeIndex > 0;
  const canNext = activeIndex < slides.length - 1;

  return (
    <section
      ref={rootRef}
      data-testid="ihk-about-carousel"
      className="mx-auto mt-[48px] w-full max-w-[782px] max-[830px]:px-[16px]"
    >
      <h2 className="font-instrument-serif m-0 mb-[30px] text-center text-[28px] min-[782px]:text-[34px] font-normal leading-[1.18] tracking-[0.48px] text-[#1C140D]">
        {heading}
      </h2>

      <div className="grid grid-cols-1 min-[782px]:grid-cols-[calc(35%-5px)_calc(65%-5px)] gap-y-[48px] gap-x-[10px] items-center">
        {/* Left Column: Crossfading Slide Caption */}
        <div className="order-2 min-[782px]:order-1 flex min-h-[70px] min-[782px]:h-[226.69px] w-full items-center justify-center px-[8px]">
          <h3
            ref={titleRef}
            key={slides[activeIndex]?.id}
            className="font-instrument-serif m-0 text-center text-[24px] min-[782px]:text-[28px] font-normal leading-[1.2] tracking-[0.56px] text-[#1C140D]"
          >
            {slides[activeIndex]?.title}
          </h3>
        </div>

        {/* Right Column: 3D Stacked Boutique Card Deck */}
        <div className="order-1 min-[782px]:order-2 flex w-full justify-center overflow-visible">
          <div
            ref={deckRef}
            style={{ perspective: "1200px" }}
            className="relative aspect-[16/9] w-[calc(100%-64px)] max-w-[403px] min-[782px]:w-[403px]"
          >
            {slides.map((slide, idx) => (
              <div
                key={slide.id}
                data-carousel-card
                onClick={() => {
                  if (idx === activeIndex && canNext) setActiveIndex(idx + 1);
                }}
                className="absolute inset-0 cursor-pointer overflow-hidden border border-[#E4D9C8] bg-[#F2ECE1] will-change-transform"
                style={{ zIndex: slides.length - idx }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.localSrc}
                  alt={slide.alt}
                  width={1200}
                  height={675}
                  loading={idx < 3 ? "eager" : "lazy"}
                  className="block h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation Row */}
        <div className="order-3 min-[782px]:col-span-2 flex items-center justify-between min-[782px]:justify-center gap-[20px]">
          <button
            type="button"
            disabled={!canPrev}
            aria-label="Previous slide"
            onClick={() => canPrev && setActiveIndex((i) => i - 1)}
            className={`flex h-[50px] w-[50px] min-[782px]:h-[60px] min-[782px]:w-[60px] shrink-0 items-center justify-center rounded-full border-0 min-[782px]:border-2 min-[782px]:border-[#1C140D]/25 bg-transparent text-[#1C140D] transition-[opacity,background-color] duration-200 ease-in-out ${
              canPrev
                ? "cursor-pointer hover:border-[#C88A2E] hover:bg-[#F2ECE1]"
                : "cursor-not-allowed opacity-25"
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="rotate-180"
            >
              <path
                d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z"
                fill="currentColor"
              />
            </svg>
          </button>

          <div className="flex min-[782px]:hidden items-center justify-center gap-[6px]">
            {slides.map((s, idx) => (
              <button
                key={`${s.id}-dot`}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[8px] w-[8px] rounded-full border-0 p-0 cursor-pointer transition-all duration-200 ${
                  idx === activeIndex ? "bg-[#C88A2E] scale-110" : "bg-[#1C140D]/25"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={!canNext}
            aria-label="Next slide"
            onClick={() => canNext && setActiveIndex((i) => i + 1)}
            className={`flex h-[50px] w-[50px] min-[782px]:h-[60px] min-[782px]:w-[60px] shrink-0 items-center justify-center rounded-full border-0 min-[782px]:border-2 min-[782px]:border-[#1C140D]/25 bg-transparent text-[#1C140D] transition-[opacity,background-color] duration-200 ease-in-out ${
              canNext
                ? "cursor-pointer hover:border-[#C88A2E] hover:bg-[#F2ECE1]"
                : "cursor-not-allowed opacity-25"
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
