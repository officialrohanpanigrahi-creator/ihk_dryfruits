"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  IHK_BRAND,
  IHK_FOOTER_COLUMNS,
  IHK_FOOTER_GUARANTEES,
  WHATSAPP_ORDER_URL,
} from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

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
          const items = footerRef.current?.querySelectorAll<HTMLElement>(
            "[data-footer-stagger]"
          );
          if (!items || items.length === 0) return;

          if (reduceMotion) {
            gsap.set(items, { opacity: 1, y: 0 });
            return;
          }

          gsap.fromTo(
            items,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: footerRef.current,
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      );
    },
    { scope: footerRef }
  );

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      data-testid="ihk-footer"
      className="relative z-20 w-full bg-[#1C140D] text-[#FAF7F2]"
    >
      {/* Main Multi-Column Navigation & Store Grid */}
      <div className="mx-auto max-w-[1440px] px-[20px] min-[600px]:px-[var(--wh-root-padding)] pt-[64px] pb-[48px]">
        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 min-[1080px]:grid-cols-[1fr_1fr_1.3fr_1.4fr] gap-y-[40px] gap-x-[36px]">
          {/* Column 1: Products */}
          <div data-footer-stagger>
            <h2 className="font-nord m-0 mb-[20px] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C88A2E]">
              Products
            </h2>
            <ul className="m-0 list-none space-y-[12px] p-0">
              {IHK_FOOTER_COLUMNS.products.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-instrument-sans inline-block text-[15px] text-[#FAF7F2]/85 no-underline transition-colors hover:text-[#C88A2E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Information */}
          <div data-footer-stagger>
            <h2 className="font-nord m-0 mb-[20px] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C88A2E]">
              Information
            </h2>
            <ul className="m-0 list-none space-y-[12px] p-0">
              {IHK_FOOTER_COLUMNS.information.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-instrument-sans inline-block text-[15px] text-[#FAF7F2]/85 no-underline transition-colors hover:text-[#C88A2E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Chandrasekharpur Store Address & Direct Lines */}
          <div data-footer-stagger>
            <h2 className="font-nord m-0 mb-[20px] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C88A2E]">
              Chandrasekharpur Store
            </h2>
            <address className="font-instrument-sans not-italic text-[14.5px] leading-[1.65] text-[#FAF7F2]/85">
              <strong className="block font-semibold text-[#FAF7F2]">
                {IHK_BRAND.fullName}
              </strong>
              <span>{IHK_BRAND.addressLines[0]}</span>
              <br />
              <span>{IHK_BRAND.addressLines[1]}</span>
              <br />
              <span>{IHK_BRAND.addressLines[2]}</span>
            </address>

            <div className="mt-[16px] space-y-[6px] font-instrument-sans text-[14px]">
              <p className="m-0">
                <span className="text-[#D7CBB8]">WhatsApp / Call: </span>
                <a
                  href={WHATSAPP_ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C88A2E] no-underline hover:underline"
                >
                  {IHK_BRAND.phoneDisplay}
                </a>
              </p>
              <p className="m-0">
                <a
                  href={`mailto:${IHK_BRAND.emails[0]}`}
                  className="text-[#FAF7F2]/85 no-underline hover:text-[#C88A2E]"
                >
                  {IHK_BRAND.emails[0]}
                </a>
                {" · "}
                <a
                  href={`mailto:${IHK_BRAND.emails[1]}`}
                  className="text-[#FAF7F2]/85 no-underline hover:text-[#C88A2E]"
                >
                  {IHK_BRAND.emails[1]}
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Newsletter Signup & Service Guarantees */}
          <div data-footer-stagger>
            <h2 className="font-nord m-0 mb-[14px] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C88A2E]">
              Fresh Harvest Updates
            </h2>
            <p className="font-instrument-sans m-0 mb-[16px] text-[14px] leading-[1.5] text-[#D7CBB8]">
              Receive seasonal UAE Medjool date arrival alerts and festive hamper offers from Bhubaneswar.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-col min-[420px]:flex-row gap-[8px]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email address"
                aria-label="Email address for IHK Dryfruits harvest updates"
                className="h-[46px] flex-1 border border-[#3E3024] bg-[#261B12] px-[14px] font-instrument-sans text-[14px] text-[#FAF7F2] placeholder:text-[#A39382] focus:border-[#C88A2E] focus:outline-none"
              />
              <button
                type="submit"
                className="h-[46px] cursor-pointer bg-[#C88A2E] px-[20px] font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C140D] transition-colors hover:bg-[#B37722] hover:text-[#FAF7F2]"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="font-instrument-sans m-0 mt-[8px] text-[13px] text-[#84B388]">
                Thank you for joining IHK Dryfruits. Fresh harvest updates will arrive shortly.
              </p>
            )}

            {/* Service Guarantees (Replacing Government App / Extension Badges) */}
            <div className="mt-[24px] grid grid-cols-1 gap-[8px] border-t border-[#32261C] pt-[18px]">
              {IHK_FOOTER_GUARANTEES.map((guarantee) => (
                <div
                  key={guarantee}
                  className="flex items-center gap-[10px] font-nord text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/90"
                >
                  <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#4A6B4D]" />
                  <span>{guarantee}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Editorial Wordmark & Crest */}
        <div
          data-footer-stagger
          className="mt-[56px] flex flex-col items-center justify-center border-t border-[#32261C] pt-[44px] text-center"
        >
          <span className="font-instrument-serif text-[34px] min-[600px]:text-[48px] font-normal tracking-[0.08em] text-[#FAF7F2]">
            {IHK_BRAND.shortWordmark}
          </span>
          <span className="font-nord mt-[6px] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C88A2E]">
            {IHK_BRAND.fullName} · {IHK_BRAND.tagline}
          </span>
        </div>

        {/* Bottom Copyright & Social Strip */}
        <div className="mt-[36px] flex flex-col min-[782px]:flex-row items-center justify-between gap-[16px] border-t border-[#32261C] pt-[24px]">
          <p className="font-instrument-sans m-0 text-[12.5px] text-[#D7CBB8]">
            © 2026 {IHK_BRAND.fullName} (IHK Dryfruits). Chandrasekharpur, Bhubaneswar.
          </p>

          <div className="flex items-center gap-[20px]">
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IHK Dryfruits WhatsApp"
              className="font-nord text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80 no-underline transition-colors hover:text-[#C88A2E]"
            >
              WhatsApp
            </a>
            <Link
              href="/gallery"
              className="font-nord text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80 no-underline transition-colors hover:text-[#C88A2E]"
            >
              Catalog
            </Link>
            <Link
              href="/about"
              className="font-nord text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80 no-underline transition-colors hover:text-[#C88A2E]"
            >
              Our Story
            </Link>
            <Link
              href="/contact"
              className="font-nord text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80 no-underline transition-colors hover:text-[#C88A2E]"
            >
              Visit Store
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
