"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  IHK_ANNOUNCEMENT_TEXT,
  IHK_BRAND,
  IHK_FEATURED_MENU_CARDS,
  IHK_MENU_TREE,
  IHK_QUICK_LINKS,
  WHATSAPP_ORDER_URL,
} from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface NavbarProps {
  variant?: "transparent" | "solid";
}

export default function Navbar({ variant = "transparent" }: NavbarProps) {
  const router = useRouter();
  const headerRef = useRef<HTMLElement>(null);
  const mainBarRef = useRef<HTMLDivElement>(null);
  const quickLinksRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerTlRef = useRef<gsap.core.Timeline | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [pastHero, setPastHero] = useState(variant === "solid");
  const [activeDesktopIdx, setActiveDesktopIdx] = useState(0);
  const [mobileAccordionIdx, setMobileAccordionIdx] = useState<number | null>(0);

  // Close Mega Menu & Search cleanly if viewport switches across desktop/mobile responsive breakpoint
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1080px)");
    const onMediaChange = () => {
      setMenuOpen(false);
      setSearchOpen(false);
    };
    mql.addEventListener("change", onMediaChange);
    return () => mql.removeEventListener("change", onMediaChange);
  }, []);

  // Track when the StatementSection curtain reaches the sticky header over Hero
  useEffect(() => {
    if (variant === "solid") return;

    const updateHeaderSurface = () => {
      const heroEl = document.querySelector<HTMLElement>("[data-testid='ihk-hero']");
      const headerH = headerRef.current?.offsetHeight ?? 102;
      const heroThreshold = heroEl
        ? Math.max(200, heroEl.offsetHeight - headerH + 30)
        : Math.max(200, window.innerHeight - headerH + 30);

      setPastHero(window.scrollY >= heroThreshold);
    };

    const rafId = requestAnimationFrame(updateHeaderSurface);
    window.addEventListener("scroll", updateHeaderSurface, { passive: true });
    window.addEventListener("resize", updateHeaderSurface, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateHeaderSurface);
      window.removeEventListener("resize", updateHeaderSurface);
    };
  }, [variant]);

  const isSolidHeader =
    variant === "solid" || pastHero || menuOpen || searchOpen;

  // Escape key & body scroll lock when Mega Menu drawer is open
  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  // Smooth GSAP surface transition for Main Nav Bar + Always-Visible Category Strip
  useGSAP(
    () => {
      const mainBar = mainBarRef.current;
      const quickLinks = quickLinksRef.current;
      if (!mainBar || !quickLinks) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1080px)",
          mobile: "(max-width: 1079px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {};
          const dur = reduceMotion ? 0.01 : 0.28;
          const ease = "power2.out";

          if (isSolidHeader) {
            gsap.to(mainBar, {
              backgroundColor: "#FAF7F2",
              color: "#1C140D",
              borderBottomColor: "#E4D9C8",
              duration: dur,
              ease,
              overwrite: "auto",
            });
            gsap.to(quickLinks, {
              backgroundColor: "#FAF7F2",
              color: "#1C140D",
              borderBottomColor: "#E4D9C8",
              duration: dur,
              ease,
              overwrite: "auto",
            });
          } else {
            gsap.to(mainBar, {
              backgroundColor: "rgba(250, 247, 242, 0)",
              color: "#FAF7F2",
              borderBottomColor: "rgba(255, 255, 255, 0.18)",
              duration: dur,
              ease,
              overwrite: "auto",
            });
            gsap.to(quickLinks, {
              backgroundColor: "rgba(250, 247, 242, 0)",
              color: "#FAF7F2",
              borderBottomColor: "rgba(255, 255, 255, 0.18)",
              duration: dur,
              ease,
              overwrite: "auto",
            });
          }
        }
      );
    },
    { scope: headerRef, dependencies: [isSolidHeader] }
  );

  // GSAP Mega Menu choreography (drawer uses CSS `hidden` whenever !menuOpen so it can never flash open on resize)
  useGSAP(
    () => {
      const drawer = drawerRef.current;
      const backdrop = backdropRef.current;
      if (!drawer || !backdrop || !menuOpen) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1080px)",
          mobile: "(max-width: 1079px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {};
          drawerTlRef.current?.kill();

          const cols = drawer.querySelectorAll<HTMLElement>("[data-menu-stagger]");
          const cards = drawer.querySelectorAll<HTMLElement>("[data-menu-card]");

          if (reduceMotion) {
            gsap.set(backdrop, { autoAlpha: 1 });
            gsap.set(drawer, { autoAlpha: 1, y: 0 });
            gsap.set([cols, cards], { opacity: 1, y: 0 });
            return;
          }

          const tl = gsap.timeline();
          tl.fromTo(
            backdrop,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.25, ease: "power2.out" },
            0
          )
            .fromTo(
              drawer,
              { autoAlpha: 0, y: -12 },
              { autoAlpha: 1, y: 0, duration: 0.32, ease: "power3.out" },
              0
            )
            .fromTo(
              cols,
              { opacity: 0, y: 12 },
              {
                opacity: 1,
                y: 0,
                duration: 0.28,
                stagger: 0.04,
                ease: "power2.out",
              },
              0.08
            )
            .fromTo(
              cards,
              { opacity: 0, y: 14, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.32,
                stagger: 0.06,
                ease: "power3.out",
              },
              0.12
            );
          drawerTlRef.current = tl;
        }
      );
    },
    { dependencies: [menuOpen] }
  );

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchValue.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    router.push(trimmed ? `/gallery?q=${encodeURIComponent(trimmed)}` : "/gallery");
  };

  const activeCategory = IHK_MENU_TREE[activeDesktopIdx] ?? IHK_MENU_TREE[0];

  return (
    <>
      {/* In-Flow Top Announcement Marquee Bar: naturally scrolls UP out of view on scroll down & back IN on scroll up (hidden while Menu is open) */}
      <div
        data-testid="ihk-announcement-bar"
        className={`relative z-[61] w-full items-center overflow-hidden border-b border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D] ${
          menuOpen ? "hidden" : "flex h-[30px]"
        }`}
      >
        <div className="wh-announcement-track font-nord text-[10px] font-semibold uppercase tracking-[0.18em]">
          <span className="inline-flex items-center px-[24px]">
            <span className="mr-[10px] inline-block h-[6px] w-[6px] rounded-full bg-[#C88A2E]" />
            {IHK_ANNOUNCEMENT_TEXT}
          </span>
          <span className="inline-flex items-center px-[24px]" aria-hidden="true">
            <span className="mr-[10px] inline-block h-[6px] w-[6px] rounded-full bg-[#C88A2E]" />
            {IHK_ANNOUNCEMENT_TEXT}
          </span>
          <span className="inline-flex items-center px-[24px]" aria-hidden="true">
            <span className="mr-[10px] inline-block h-[6px] w-[6px] rounded-full bg-[#C88A2E]" />
            {IHK_ANNOUNCEMENT_TEXT}
          </span>
          <span className="inline-flex items-center px-[24px]" aria-hidden="true">
            <span className="mr-[10px] inline-block h-[6px] w-[6px] rounded-full bg-[#C88A2E]" />
            {IHK_ANNOUNCEMENT_TEXT}
          </span>
        </div>
      </div>

      {/* Sticky Main Header + Always-Visible Category Strip */}
      <header
        ref={headerRef}
        data-testid="ihk-header"
        data-solid={isSolidHeader ? "true" : "false"}
        className="sticky top-0 z-[60] w-full"
      >
        {/* Main Navigation Bar */}
        <div
          ref={mainBarRef}
          data-testid="ihk-main-bar"
          className={`w-full border-b ${
            variant === "solid"
              ? "border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D]"
              : "border-white/15 bg-transparent text-[#FAF7F2]"
          }`}
        >
          <div className="mx-auto grid h-[60px] min-[1080px]:h-[68px] w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-[16px] min-[600px]:px-[var(--wh-root-padding)]">
            {/* Left: Menu Trigger + Search Modal Trigger */}
            <div className="flex items-center gap-[12px] min-[600px]:gap-[20px]">
              <button
                type="button"
                data-testid="ihk-menu-button"
                aria-expanded={menuOpen}
                aria-controls="ihk-mega-menu"
                onClick={() => {
                  setMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                className="group inline-flex cursor-pointer items-center gap-[8px] border-0 bg-transparent p-0 font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-current transition-opacity hover:opacity-75"
              >
                <span
                  className="relative flex h-[12px] w-[18px] flex-col justify-between"
                  aria-hidden="true"
                >
                  <span
                    className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                      menuOpen ? "translate-y-[5px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-full bg-current transition-opacity duration-200 ${
                      menuOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                      menuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                    }`}
                  />
                </span>
                <span>{menuOpen ? "Close" : "Menu"}</span>
              </button>

              <button
                type="button"
                data-testid="ihk-search-button"
                aria-label="Search Dry Fruits & Catalog"
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMenuOpen(false);
                }}
                className="inline-flex cursor-pointer items-center gap-[6px] border-0 bg-transparent p-[4px] font-nord text-[11px] font-semibold uppercase tracking-[0.14em] text-current transition-opacity hover:opacity-75"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span className="hidden min-[782px]:inline">Search</span>
              </button>
            </div>

            {/* Center: IHK DRYFRUITS Crest & Editorial Wordmark */}
            <div className="flex justify-center">
              <Link
                href="/"
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(false);
                }}
                className="group flex flex-col items-center text-current no-underline"
              >
                <span className="flex items-center gap-[8px]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#C88A2E] transition-transform duration-300 group-hover:scale-105"
                  >
                    <path
                      d="M12 2C12 2 6 7.5 6 13.5C6 17.5 8.686 21 12 21C15.314 21 18 17.5 18 13.5C18 7.5 12 2 12 2Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M12 6.5V19.5M12 13L15.5 10.5M12 15.5L8.5 13"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="font-instrument-serif text-[20px] min-[600px]:text-[24px] min-[1080px]:text-[27px] font-normal tracking-[0.06em] uppercase whitespace-nowrap">
                    {IHK_BRAND.shortWordmark}
                  </span>
                </span>
                <span className="hidden min-[782px]:block font-nord text-[8.5px] font-semibold uppercase tracking-[0.26em] opacity-75">
                  Bhubaneswar · UAE Imports
                </span>
              </Link>
            </div>

            {/* Right: Order on WhatsApp CTA (+91 97660 17917) */}
            <div className="flex items-center justify-end">
              <a
                href={WHATSAPP_ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="ihk-header-whatsapp"
                className={`inline-flex items-center gap-[7px] px-[10px] min-[600px]:px-[16px] py-[7px] min-[600px]:py-[8px] font-nord text-[10px] min-[600px]:text-[11px] font-semibold uppercase tracking-[0.12em] no-underline transition-colors duration-200 whitespace-nowrap ${
                  isSolidHeader
                    ? "bg-[#C88A2E] text-[#1C140D] hover:bg-[#B37722] hover:text-[#FAF7F2]"
                    : "border border-[#C88A2E] bg-[#C88A2E]/90 text-[#1C140D] hover:bg-[#C88A2E]"
                }`}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.828 14.125c-.25.703-1.438 1.344-1.984 1.422-.5.078-1.156.109-1.859-.109-.438-.141-.984-.328-1.688-.641-2.953-1.266-4.875-4.25-5.031-4.453-.141-.188-1.203-1.594-1.203-3.047 0-1.453.75-2.156 1.031-2.469.281-.313.609-.391.813-.391h.578c.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                </svg>
                <span className="hidden min-[460px]:inline">Order on WhatsApp</span>
                <span className="min-[460px]:hidden">Order</span>
              </a>
            </div>
          </div>

          {/* Expanding Search Modal Bar */}
          {searchOpen && (
            <div className="border-t border-[#E4D9C8] bg-[#FAF7F2] px-[16px] min-[600px]:px-[var(--wh-root-padding)] py-[14px] text-[#1C140D]">
              <form
                onSubmit={handleSearchSubmit}
                className="mx-auto flex w-full max-w-[780px] items-center gap-[10px]"
              >
                <input
                  type="search"
                  autoFocus
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search almonds, W180 cashews, Medjool dates, seeds, berries..."
                  aria-label="Search IHK Dryfruits catalog"
                  className="h-[44px] flex-1 border border-[#E4D9C8] bg-white px-[14px] font-instrument-sans text-[15px] text-[#1C140D] placeholder:text-[#6B5D50] focus:border-[#C88A2E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-[44px] cursor-pointer bg-[#1C140D] px-[20px] font-nord text-[11px] font-semibold uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#C88A2E] hover:text-[#1C140D]"
                >
                  Search
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Horizontal Scrollable Category Strip — ALWAYS VISIBLE right below Main Bar */}
        <nav
          ref={quickLinksRef}
          aria-label="Quick collections"
          data-testid="ihk-quick-links"
          className={`w-full border-b ${
            variant === "solid"
              ? "border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D]"
              : "border-white/15 bg-transparent text-[#FAF7F2]"
          }`}
        >
          <ul className="no-scrollbar mx-auto flex h-[34px] max-w-[1440px] list-none items-center justify-start min-[900px]:justify-center gap-[20px] min-[900px]:gap-[28px] overflow-x-auto px-[16px] min-[600px]:px-[var(--wh-root-padding)] m-0">
            {IHK_QUICK_LINKS.map((item) => (
              <li key={item.label} className="shrink-0">
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-nord inline-block py-[6px] text-[10px] font-semibold uppercase tracking-[0.16em] text-current no-underline transition-colors hover:text-[#C88A2E] whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Mega Menu Backdrop (strictly hidden whenever !menuOpen) */}
      <div
        ref={backdropRef}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 bg-[#1C140D]/60 backdrop-blur-xs ${
          menuOpen ? "block" : "hidden"
        }`}
      />

      {/* Full-Screen Editorial Mega Menu Drawer (strictly hidden whenever !menuOpen) */}
      <div
        id="ihk-mega-menu"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="IHK Dryfruits Navigation Menu"
        aria-hidden={!menuOpen}
        style={{ top: "var(--ihk-header-height)" }}
        className={`fixed left-0 right-0 bottom-0 z-[55] overflow-y-auto border-t border-[#E4D9C8] bg-[#FAF7F2] text-[#1C140D] ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-[20px] min-[600px]:px-[var(--wh-root-padding)] py-[32px] min-[1080px]:py-[48px]">
          {/* Desktop Multi-Column Drawer (1080px+) */}
          <div className="hidden min-[1080px]:grid grid-cols-[260px_1fr_420px] gap-[48px] items-start">
            {/* Column 1: Primary Categories */}
            <div data-menu-stagger className="border-r border-[#E4D9C8] pr-[24px]">
              <p className="font-nord mb-[18px] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B5D50]">
                Collections
              </p>
              <ul className="m-0 list-none space-y-[6px] p-0">
                {IHK_MENU_TREE.map((cat, idx) => {
                  const active = idx === activeDesktopIdx;
                  return (
                    <li key={cat.title}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveDesktopIdx(idx)}
                        onFocus={() => setActiveDesktopIdx(idx)}
                        onClick={() => {
                          setMenuOpen(false);
                          router.push(cat.href);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between border-0 bg-transparent px-0 py-[10px] text-left font-instrument-serif text-[26px] leading-[1.2] transition-colors ${
                          active
                            ? "text-[#C88A2E] underline decoration-[#C88A2E] underline-offset-4"
                            : "text-[#1C140D] hover:text-[#C88A2E]"
                        }`}
                      >
                        <span>{cat.title}</span>
                        <span className="text-[16px]" aria-hidden="true">
                          →
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Column 2: Active Category Items + Direct Store Summary */}
            <div data-menu-stagger className="flex flex-col justify-between">
              <div>
                <p className="font-nord mb-[18px] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B5D50]">
                  {activeCategory.title}
                </p>
                <ul className="m-0 list-none space-y-[14px] p-0">
                  {activeCategory.children?.map((child) => {
                    const isExternal = child.href.startsWith("http");
                    return (
                      <li key={child.title}>
                        {isExternal ? (
                          <a
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-instrument-sans inline-block text-[17px] font-medium text-[#1C140D] no-underline transition-colors hover:text-[#C88A2E]"
                          >
                            {child.title} ↗
                          </a>
                        ) : (
                          <Link
                            href={child.href}
                            onClick={() => setMenuOpen(false)}
                            className="font-instrument-sans inline-block text-[17px] font-medium text-[#1C140D] no-underline transition-colors hover:text-[#C88A2E]"
                          >
                            {child.title}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-[48px] border-t border-[#E4D9C8] pt-[24px]">
                <p className="font-nord m-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A6B4D]">
                  Chandrasekharpur Flagship Store
                </p>
                <p className="font-instrument-sans m-0 mt-[8px] text-[14px] leading-[1.6] text-[#6B5D50]">
                  {IHK_BRAND.addressLines.join(" ")} · {IHK_BRAND.phoneDisplay}
                </p>
              </div>
            </div>

            {/* Column 3: 3 Featured Visual Showcase Cards */}
            <div data-menu-stagger>
              <p className="font-nord mb-[18px] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B5D50]">
                Featured Arrivals
              </p>
              <div className="grid grid-cols-1 gap-[14px]">
                {IHK_FEATURED_MENU_CARDS.map((card) => (
                  <Link
                    key={card.label}
                    data-menu-card
                    href={card.href}
                    onClick={() => setMenuOpen(false)}
                    className="group relative flex h-[112px] items-center overflow-hidden border border-[#E4D9C8] bg-[#F2ECE1] no-underline transition-colors hover:border-[#C88A2E]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.image}
                      alt={card.label}
                      className="h-full w-[132px] shrink-0 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="px-[16px]">
                      <span className="font-instrument-serif block text-[20px] leading-[1.2] text-[#1C140D] group-hover:text-[#C88A2E]">
                        {card.label}
                      </span>
                      <span className="font-nord mt-[6px] inline-block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#4A6B4D]">
                        View Selection →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Accordion Drawer (<1080px) */}
          <div className="flex flex-col gap-[24px] min-[1080px]:hidden">
            <div className="divide-y divide-[#E4D9C8] border-y border-[#E4D9C8]">
              {IHK_MENU_TREE.map((cat, idx) => {
                const isOpen = mobileAccordionIdx === idx;
                return (
                  <div key={cat.title} data-menu-stagger className="py-[12px]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setMobileAccordionIdx(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent p-0 text-left font-instrument-serif text-[24px] text-[#1C140D]"
                    >
                      <span>{cat.title}</span>
                      <span className="font-instrument-sans text-[20px] text-[#C88A2E]">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && cat.children && (
                      <ul className="m-0 mt-[10px] list-none space-y-[10px] pl-[12px]">
                        {cat.children.map((child) => {
                          const isExternal = child.href.startsWith("http");
                          return (
                            <li key={child.title}>
                              {isExternal ? (
                                <a
                                  href={child.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-instrument-sans block text-[15px] text-[#6B5D50] no-underline"
                                >
                                  {child.title} ↗
                                </a>
                              ) : (
                                <Link
                                  href={child.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="font-instrument-sans block text-[15px] text-[#1C140D] no-underline hover:text-[#C88A2E]"
                                >
                                  {child.title}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 min-[600px]:grid-cols-3 gap-[12px]">
              {IHK_FEATURED_MENU_CARDS.map((card) => (
                <Link
                  key={card.label}
                  data-menu-card
                  href={card.href}
                  onClick={() => setMenuOpen(false)}
                  className="group relative aspect-[16/10] overflow-hidden border border-[#E4D9C8] no-underline"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.label}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C140D]/85 via-[#1C140D]/25 to-transparent" />
                  <span className="font-instrument-serif absolute bottom-[12px] left-[12px] right-[12px] text-[18px] leading-[1.2] text-[#FAF7F2]">
                    {card.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
