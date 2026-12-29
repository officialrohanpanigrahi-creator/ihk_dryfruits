"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IhkProductItem } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RelatedItemsSectionProps {
  heading?: string;
  items: readonly IhkProductItem[];
}

export default function RelatedItemsSection({
  heading = "Related Dry Fruits & Hampers",
  items,
}: RelatedItemsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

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
            "[data-related-card]"
          );
          if (!cards || cards.length === 0 || reduceMotion) return;

          gsap.fromTo(
            cards,
            { opacity: 0.4, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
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

  return (
    <section
      ref={sectionRef}
      data-testid="ihk-product-related"
      className="mx-auto mt-[64px] w-full max-w-[1200px] border-t border-[#E4D9C8] pt-[48px] pb-[72px] max-[1279px]:px-[16px] min-[600px]:max-[1279px]:px-[var(--wh-root-padding)]"
    >
      <div className="mb-[30px] flex flex-wrap items-end justify-between gap-[16px]">
        <h2 className="font-instrument-serif m-0 text-[30px] min-[782px]:text-[38.008px] font-normal leading-[1.18] tracking-[0.76px] text-[#1C140D]">
          {heading}
        </h2>
        <Link
          href="/gallery"
          className="font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C88A2E] no-underline hover:underline"
        >
          View Full Catalog →
        </Link>
      </div>

      <ul className="m-0 grid list-none grid-cols-1 min-[601px]:grid-cols-2 gap-[30px] p-0">
        {items.slice(0, 2).map((item) => (
          <li key={item.id} data-related-card className="m-0 p-0">
            <Link
              href={`/product?item=${encodeURIComponent(item.slug)}`}
              className="group relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden border border-[#E4D9C8] p-[18px] text-[#FAF7F2] no-underline focus-visible:outline-2 focus-visible:outline-[#C88A2E]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-[#1C140D] opacity-40 min-[782px]:opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] min-[782px]:group-hover:opacity-75"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.localSrc}
                alt={item.alt}
                width={1024}
                height={683}
                loading="eager"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[782px]:group-hover:scale-[1.03]"
              />
              <div className="relative z-[3] flex max-w-[90%] flex-col items-center text-center opacity-100 min-[782px]:opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] min-[782px]:group-hover:opacity-100">
                <span className="font-nord mb-[4px] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C88A2E]">
                  {item.originBadge}
                </span>
                <h3 className="font-instrument-serif m-0 text-[24px] min-[960px]:text-[28px] font-normal leading-[1.18] tracking-[0.56px] text-[#FAF7F2]">
                  {item.title}
                </h3>
                <span className="font-instrument-sans mt-[6px] text-[14px] text-[#FAF7F2]/90">
                  From ₹{item.packPrices[0].price} · {item.packPrices[0].weight}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
