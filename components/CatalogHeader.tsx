"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { IhkCatalogFilter } from "@/lib/ihk-data";

gsap.registerPlugin(useGSAP);

interface CatalogHeaderProps {
  title?: string;
  searchPlaceholder?: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: () => void;
  filters: readonly IhkCatalogFilter[];
  activeFilter: string;
  onFilterChange: (slug: string) => void;
}

export default function CatalogHeader({
  title = "IHK Catalog",
  searchPlaceholder = "Search dry fruits, seeds, berries, saffron...",
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  filters,
  activeFilter,
  onFilterChange,
}: CatalogHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);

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
          const els = headerRef.current?.querySelectorAll<HTMLElement>(
            "[data-catalog-stagger]"
          );
          if (!els || els.length === 0) return;

          if (reduceMotion) {
            gsap.set(els, { opacity: 1, y: 0 });
            return;
          }

          gsap.fromTo(
            els,
            { opacity: 0.25, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
            }
          );
        }
      );
    },
    { scope: headerRef }
  );

  return (
    <div ref={headerRef} className="w-full bg-[#FAF7F2] text-[#1C140D]">
      {/* Deep Roasted Espresso Page Topper */}
      <section
        data-testid="ihk-catalog-topper"
        className="w-full px-[16px] min-[600px]:px-[var(--wh-root-padding)] pt-[44px] pb-[44px] min-[600px]:pt-[56px] min-[600px]:pb-[48px] min-[1080px]:pt-[64px] min-[1080px]:pb-[48px] text-[#FAF7F2]"
        style={{
          backgroundColor: "#1C140D",
          backgroundImage: "linear-gradient(0deg, #1C140D 24.28%, #2B1F14 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1080px] text-center">
          <p className="font-nord m-0 mb-[10px] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C88A2E]">
            International Hare Krishna Dryfruit · Bhubaneswar
          </p>
          <h1 className="font-instrument-serif m-0 text-center text-[45.1875px] min-[600px]:text-[62.512px] min-[1200px]:text-[82.04px] font-normal leading-[1.08] tracking-[1.2px] text-[#FAF7F2]">
            {title}
          </h1>
        </div>
      </section>

      {/* Inline Editorial Search Input */}
      <div
        data-catalog-stagger
        className="mx-auto mt-[42px] w-full max-w-[1200px] max-[1279px]:px-[16px] min-[600px]:max-[1279px]:px-[var(--wh-root-padding)]"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit?.();
          }}
          className="mx-auto flex w-full max-w-[780px] items-center border border-[#E4D9C8] bg-[#F2ECE1]"
        >
          <label htmlFor="ihk-catalog-search" className="sr-only">
            {searchPlaceholder}
          </label>
          <input
            id="ihk-catalog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-[52px] flex-1 border-0 bg-transparent px-[18px] font-instrument-sans text-[16px] text-[#1C140D] placeholder:text-[#6B5D50] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search Catalog"
            className="flex h-[52px] cursor-pointer items-center justify-center border-0 bg-[#1C140D] px-[22px] font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#C88A2E] hover:text-[#1C140D]"
          >
            Search
          </button>
        </form>
      </div>

      {/* Horizontal Collection Filter Tabs (Desktop) & Select Dropdown (Mobile) */}
      <div
        data-catalog-stagger
        data-testid="ihk-catalog-tabs"
        className="mx-auto mt-[32px] w-full max-w-[1200px] max-[1279px]:px-[16px] min-[600px]:max-[1279px]:px-[var(--wh-root-padding)]"
      >
        {/* Mobile Filter Select (<640px) */}
        <div className="block min-[640px]:hidden">
          <label htmlFor="ihk-mobile-filter" className="sr-only">
            Filter Collection
          </label>
          <select
            id="ihk-mobile-filter"
            value={activeFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="h-[48px] w-full border border-[#E4D9C8] bg-[#F2ECE1] px-[14px] font-nord text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1C140D] focus:border-[#C88A2E] focus:outline-none"
          >
            {filters.map((f) => (
              <option key={f.slug || "all"} value={f.slug}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop & Tablet Horizontal Tabs (>=640px) */}
        <ul className="no-scrollbar m-0 hidden min-[640px]:flex list-none items-center justify-start min-[900px]:justify-center gap-[28px] overflow-x-auto border-b border-[#E4D9C8] p-0">
          {filters.map((f) => {
            const isActive = f.slug === activeFilter;
            return (
              <li key={f.slug || "all"} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(f.slug)}
                  className={`font-nord relative cursor-pointer border-0 bg-transparent px-[4px] py-[14px] text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "text-[#1C140D] after:absolute after:inset-x-0 after:bottom-0 after:h-[2.5px] after:bg-[#C88A2E]"
                      : "text-[#6B5D50] hover:text-[#1C140D]"
                  }`}
                >
                  {f.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
