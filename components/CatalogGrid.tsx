"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IhkProductItem } from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CatalogGridProps {
  items: readonly IhkProductItem[];
  filterKey: string;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  emptyMessage?: string;
}

export default function CatalogGrid({
  items,
  filterKey,
  currentPage,
  totalPages,
  onPageChange,
  emptyMessage = "No dry fruits or hampers matched your search criteria.",
}: CatalogGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isFirstRenderRef = useRef(true);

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
          const cards = containerRef.current?.querySelectorAll<HTMLElement>(
            "[data-catalog-card]"
          );
          if (!cards || cards.length === 0) return;

          if (reduceMotion) {
            gsap.set(cards, { opacity: 1, y: 0 });
            return;
          }

          if (isFirstRenderRef.current) {
            isFirstRenderRef.current = false;
            cards.forEach((card, idx) => {
              if (idx < 2) {
                gsap.set(card, { opacity: 1, y: 0 });
                return;
              }
              gsap.fromTo(
                card,
                { opacity: 0.9, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.5,
                  delay: (idx % 2) * 0.06,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 95%",
                    once: true,
                  },
                }
              );
            });
          } else {
            gsap.fromTo(
              cards,
              { opacity: 0, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.28,
                stagger: 0.035,
                ease: "power2.out",
              }
            );
          }
        }
      );
    },
    { scope: containerRef, dependencies: [filterKey, currentPage] }
  );

  const pageTokens: number[] = [];
  for (let p = 1; p <= totalPages; p++) pageTokens.push(p);

  return (
    <div
      ref={containerRef}
      className="mx-auto w-full max-w-[1200px] pb-[72px] max-[1279px]:px-[16px] min-[600px]:max-[1279px]:px-[var(--wh-root-padding)]"
    >
      {items.length === 0 ? (
        <div className="my-[64px] border border-[#E4D9C8] bg-[#F2ECE1] py-[48px] text-center font-instrument-sans text-[15px] text-[#1C140D]">
          {emptyMessage}
        </div>
      ) : (
        <ul
          data-testid="ihk-catalog-grid"
          className="m-0 mt-[30px] grid w-full list-none grid-cols-1 min-[601px]:grid-cols-2 gap-[30px] p-0"
        >
          {items.map((item, idx) => (
            <li
              key={item.id}
              data-catalog-card
              data-testid={`ihk-gallery-card-${idx}`}
              className="relative m-0 p-0"
            >
              <div className="group flex flex-col border border-[#E4D9C8] bg-[#F2ECE1] transition-colors duration-200 hover:border-[#C88A2E]">
                {/* 3:2 Hover Overlay Visual Surface Preserving White House Cadence */}
                <div className="relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden p-[18.072px] text-[#FAF7F2]">
                  <Link
                    href={`/product?item=${encodeURIComponent(item.slug)}`}
                    aria-labelledby={`catalog-title-${item.id}`}
                    className="absolute inset-0 z-[2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C88A2E]"
                  />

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
                    loading={idx < 4 ? "eager" : "lazy"}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />

                  {/* Hover Title Overlay */}
                  <div className="pointer-events-none relative z-[1] w-full text-center opacity-100 min-[782px]:opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] min-[782px]:group-hover:opacity-100">
                    <span className="font-nord mb-[6px] inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C88A2E]">
                      {item.originBadge}
                    </span>
                    <h2
                      id={`catalog-title-${item.id}`}
                      className="font-instrument-serif m-0 text-center text-[26px] font-normal leading-[1.18] tracking-[0.02em] text-[#FAF7F2]"
                    >
                      {item.title}
                    </h2>
                  </div>
                </div>

                {/* Editorial Caption & Starting Weight Footer Strip */}
                <Link
                  href={`/product?item=${encodeURIComponent(item.slug)}`}
                  className="flex items-center justify-between gap-[12px] border-t border-[#E4D9C8] bg-[#FAF7F2] px-[18px] py-[14px] text-[#1C140D] no-underline transition-colors group-hover:bg-[#F2ECE1]"
                >
                  <div className="min-w-0">
                    <span className="font-nord block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#4A6B4D]">
                      {item.categoryLabel}
                    </span>
                    <span className="font-instrument-serif block truncate text-[21px] text-[#1C140D]">
                      {item.title}
                    </span>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="font-nord block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B5D50]">
                      From 250g
                    </span>
                    <span className="font-instrument-sans block text-[16px] font-semibold text-[#C88A2E]">
                      ₹{item.packPrices[0].price}
                    </span>
                  </div>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Numbered Pagination Bar */}
      {totalPages > 1 && (
        <nav
          aria-label="Catalog pagination"
          className="mt-[48px] flex items-center justify-center gap-[10px]"
        >
          {pageTokens.map((p) => {
            const active = p === currentPage;
            return (
              <button
                key={p}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onPageChange(p)}
                className={`font-nord flex h-[40px] w-[40px] cursor-pointer items-center justify-center border text-[12px] font-semibold transition-colors ${
                  active
                    ? "border-[#1C140D] bg-[#1C140D] text-[#FAF7F2]"
                    : "border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D] hover:border-[#C88A2E] hover:text-[#C88A2E]"
                }`}
              >
                {p}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
