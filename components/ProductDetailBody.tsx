"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  buildWhatsAppUrl,
  IHK_BRAND,
  type IhkPackPrice,
  type IhkProductItem,
} from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProductDetailBodyProps {
  product: IhkProductItem;
}

export default function ProductDetailBody({ product }: ProductDetailBodyProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);

  const [selectedPack, setSelectedPack] = useState<IhkPackPrice>(
    product.packPrices[1] ?? product.packPrices[0]
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight")
        setLightboxIdx((p) =>
          p === null ? null : (p + 1) % product.galleryPhotos.length
        );
      else if (e.key === "ArrowLeft")
        setLightboxIdx((p) =>
          p === null
            ? null
            : (p - 1 + product.galleryPhotos.length) % product.galleryPhotos.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, product.galleryPhotos.length]);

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
          const blocks = wrapRef.current?.querySelectorAll<HTMLElement>(
            "[data-product-reveal]"
          );
          if (!blocks || blocks.length === 0 || reduceMotion) return;

          gsap.fromTo(
            blocks,
            { opacity: 0.4, y: 14 },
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
    { scope: wrapRef, dependencies: [product.slug] }
  );

  const whatsappUrl = buildWhatsAppUrl(
    `Namaste ${IHK_BRAND.name}! I would like to order ${product.title} (${selectedPack.weight} — ₹${selectedPack.price}) from your Bhubaneswar store.`
  );

  const activePhoto =
    lightboxIdx !== null ? product.galleryPhotos[lightboxIdx] : null;
  const qualifiesFreeShipping = selectedPack.price >= 1000;

  return (
    <div
      ref={wrapRef}
      className="mx-auto w-full max-w-[1200px] max-[1279px]:px-[16px] min-[600px]:max-[1279px]:px-[var(--wh-root-padding)]"
    >
      {/* Editorial 2-Column Showcase + Pack Selection Panel */}
      <div className="grid grid-cols-1 min-[960px]:grid-cols-[1.25fr_1fr] gap-[36px] items-start">
        {/* Left: Primary Visual Grid & Lightbox Triggers */}
        <div data-product-reveal className="space-y-[18px]">
          <div className="group relative aspect-[3/2] w-full overflow-hidden border border-[#E4D9C8] bg-[#F2ECE1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.galleryPhotos[0]?.localSrc ?? product.localSrc}
              alt={product.galleryPhotos[0]?.alt ?? product.alt}
              onClick={() => setLightboxIdx(0)}
              className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              aria-label="Enlarge showcase image"
              className="absolute right-[14px] bottom-[14px] cursor-pointer border border-[#FAF7F2]/40 bg-[#1C140D]/75 px-[12px] py-[6px] font-nord text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] backdrop-blur-xs transition-colors hover:border-[#C88A2E] hover:text-[#C88A2E]"
            >
              Zoom View
            </button>
          </div>

          {product.galleryPhotos.length > 1 && (
            <div className="grid grid-cols-2 min-[600px]:grid-cols-3 gap-[14px]">
              {product.galleryPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative aspect-[3/2] cursor-pointer overflow-hidden border border-[#E4D9C8] bg-[#F2ECE1] p-0 focus-visible:outline-2 focus-visible:outline-[#C88A2E]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.localSrc}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Interactive Pack Selector, Origin Notes, and WhatsApp Order */}
        <div
          data-product-reveal
          data-testid="ihk-product-order-panel"
          className="border border-[#E4D9C8] bg-[#F2ECE1] p-[24px] min-[600px]:p-[32px]"
        >
          <span className="font-nord inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A6B4D]">
            {product.categoryLabel} · {product.originBadge}
          </span>

          <h2 className="font-instrument-serif m-0 mt-[8px] text-[30px] min-[600px]:text-[36px] font-normal leading-[1.15] text-[#1C140D]">
            {product.title}
          </h2>

          <p className="font-instrument-sans m-0 mt-[14px] text-[15.5px] leading-[1.6] text-[#1C140D]">
            {product.description}
          </p>

          {/* Interactive Pack Size Selector (250g / 500g / 1kg) */}
          <div className="mt-[26px] border-t border-[#E4D9C8] pt-[22px]">
            <div className="flex items-baseline justify-between">
              <span className="font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C140D]">
                Select Pack Weight
              </span>
              <span
                data-testid="ihk-product-price"
                className="font-instrument-serif text-[32px] font-normal text-[#1C140D]"
              >
                ₹{selectedPack.price}
              </span>
            </div>

            <div className="mt-[12px] grid grid-cols-3 gap-[10px]">
              {product.packPrices.map((pack) => {
                const active = pack.weight === selectedPack.weight;
                return (
                  <button
                    key={pack.weight}
                    type="button"
                    aria-pressed={active}
                    data-testid={`ihk-pack-${pack.weight}`}
                    onClick={() => setSelectedPack(pack)}
                    className={`cursor-pointer border px-[10px] py-[12px] text-center transition-colors ${
                      active
                        ? "border-[#1C140D] bg-[#1C140D] text-[#FAF7F2]"
                        : "border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D] hover:border-[#C88A2E]"
                    }`}
                  >
                    <span className="font-nord block text-[11px] font-semibold uppercase tracking-[0.14em]">
                      {pack.weight}
                    </span>
                    <span
                      className={`font-instrument-sans mt-[2px] block text-[13px] ${
                        active ? "text-[#C88A2E]" : "text-[#6B5D50]"
                      }`}
                    >
                      ₹{pack.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-instrument-sans m-0 mt-[12px] text-[13px] text-[#4A6B4D]">
              {qualifiesFreeShipping
                ? "✓ Eligible for Free Shipping across Odisha & India"
                : "Free shipping on orders above ₹1,000 · Hygienic vacuum-sealed pack"}
            </p>
          </div>

          {/* 1-Click WhatsApp Order CTA */}
          <div className="mt-[22px] space-y-[10px]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ihk-product-whatsapp-btn"
              className="flex h-[52px] w-full items-center justify-center gap-[10px] bg-[#C88A2E] px-[20px] font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C140D] no-underline transition-colors hover:bg-[#1C140D] hover:text-[#FAF7F2]"
            >
              Order {selectedPack.weight} on WhatsApp · ₹{selectedPack.price}
            </a>
            <p className="font-instrument-sans m-0 text-center text-[12.5px] text-[#6B5D50]">
              Direct desk: {IHK_BRAND.phoneDisplay} · Same-day dispatch in Bhubaneswar
            </p>
          </div>

          {/* Health Benefits & Storage Tips */}
          <div className="mt-[24px] space-y-[16px] border-t border-[#E4D9C8] pt-[20px]">
            <div>
              <h3 className="font-nord m-0 mb-[8px] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1C140D]">
                Nutritional & Purity Notes
              </h3>
              <ul className="m-0 list-disc space-y-[6px] pl-[18px] font-instrument-sans text-[14px] leading-[1.55] text-[#1C140D]">
                {product.healthNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="border border-[#E4D9C8] bg-[#FAF7F2] p-[14px]">
              <span className="font-nord block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C88A2E]">
                Storage & Freshness Guide
              </span>
              <p className="font-instrument-sans m-0 mt-[4px] text-[13.5px] leading-[1.5] text-[#6B5D50]">
                {product.storageTips}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          id="ihk-gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C140D]/90 p-[20px]"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightboxIdx(null)}
            className="fixed right-[20px] top-[20px] z-[110] cursor-pointer border border-[#FAF7F2]/40 bg-transparent px-[14px] py-[8px] font-nord text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2] hover:border-[#C88A2E] hover:text-[#C88A2E]"
          >
            Close ✕
          </button>

          <div
            ref={modalCardRef}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-[1000px] flex-col items-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhoto.localSrc}
              alt={activePhoto.alt}
              className="max-h-[76vh] w-auto max-w-full object-contain"
            />
            <p className="font-instrument-sans m-0 mt-[14px] text-center text-[14px] text-[#FAF7F2]/90">
              {activePhoto.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
