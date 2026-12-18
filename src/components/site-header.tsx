"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { BOOKING_URL } from "@/lib/constants";

const CLUB_LANDING_PATH = "/courtside-kids";

const navItems = [
  { label: "Brands", href: "/#brands-section" },
  { label: "Market Dates", href: "/market-dates" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [mobileMenuOpen]);

  const scrollToTop = (behavior: ScrollBehavior = "smooth") => {
    window.scrollTo({ top: 0, behavior });
  };

  const scrollToBrandsSection = (behavior: ScrollBehavior = "smooth") => {
    const brandsSection = document.getElementById("brands-section");

    if (!brandsSection) {
      return;
    }

    const headerElement = document.querySelector<HTMLElement>("[data-site-header]");
    const headerHeight = headerElement?.getBoundingClientRect().height ?? 0;
    const targetPosition =
      brandsSection.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior,
    });
  };

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);

    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    window.history.replaceState(null, "", "/");
    scrollToTop();
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: (typeof navItems)[number],
  ) => {
    setMobileMenuOpen(false);

    if (item.label === "Brands") {
      if (pathname !== "/") {
        return;
      }

      event.preventDefault();
      window.history.replaceState(null, "", "/#brands-section");
      requestAnimationFrame(() => scrollToBrandsSection("smooth"));
      return;
    }

    if (pathname === item.href) {
      event.preventDefault();
      window.history.replaceState(null, "", item.href);
      scrollToTop();
    }
  };

  useEffect(() => {
    if (pathname === CLUB_LANDING_PATH && window.location.hash) return;
    if (pathname !== "/") {
      scrollToTop("auto");
      return;
    }

    if (window.location.hash === "#brands-section") {
      requestAnimationFrame(() => {
        scrollToBrandsSection("auto");
      });
      return;
    }

    scrollToTop("auto");
  }, [pathname]);

  if (pathname === CLUB_LANDING_PATH) {
    return (
      <header
        data-site-header
        className="sticky top-0 z-40 border-b border-[#0b513f]/15 bg-[#fbfaf6]/94 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-3 px-4 py-4 sm:px-[5%]">
          <Link href="/" aria-label="Buttercup Bebe showroom" className="flex items-center gap-5">
            <Image src="/brand-logos/courtside-clear.png" alt="Courtside Kids" width={2170} height={725} sizes="(max-width: 639px) 130px, 160px" priority className="h-auto w-[min(32vw,130px)] sm:w-40" />
            <span className="hidden border-l border-[#174c39]/25 pl-5 text-xs text-[#355c50] md:block">Represented by Buttercup Bebe</span>
          </Link>
          <nav aria-label="Club buyers" className="flex items-center gap-8 text-sm font-medium text-[#104636]">
            <a className="hidden hover:underline lg:block" href="#collection">Browse styles</a>
            <a className="hidden hover:underline lg:block" href="#golf-digest">Golf Digest</a>
            <Link href={BOOKING_URL} className="shrink-0 bg-[#0b4233] px-3 py-3 text-[11px] font-semibold !text-white hover:bg-[#17694f] sm:px-5 sm:text-sm">Book a virtual meeting</Link>
          </nav>
        </div>
      </header>
    );
  }

  return (
    <header
      data-site-header
      className={`${pathname === BOOKING_URL ? "relative" : "sticky top-0"} z-40 border-b border-[var(--border-soft)] bg-[var(--surface-overlay)] backdrop-blur-md`}
    >
      <div className="border-b border-[var(--border-soft)] bg-[var(--surface-strong)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="py-2 text-center text-[0.62rem] font-semibold uppercase text-[var(--ink-muted)] sm:text-[0.66rem]">
            Dallas Market Center + AmericasMart Atlanta Showrooms
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3 py-3 sm:gap-4">
          <Link
            href="/"
            scroll
            onClick={handleLogoClick}
            aria-label="Buttercup Bebe home"
            className="inline-flex shrink-0 items-center"
          >
            <Image
              src="/brand/buttercup-bebe-logo.svg"
              unoptimized
              alt="Buttercup Bebe Logo"
              width={1180}
              height={450}
              priority
              className="h-auto w-[175px] sm:w-[225px] lg:w-[280px]"
            />
          </Link>

          <nav aria-label="Primary" className="ml-1 hidden min-w-0 overflow-x-auto md:block">
            <ul className="flex min-w-max items-center gap-2 text-sm sm:gap-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    scroll={item.label !== "Brands"}
                    onClick={(event) => handleNavClick(event, item)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={buttonStyles({
                      variant: "ghost",
                      size: "sm",
                      className: `normal-case ${pathname === item.href ? "bg-[var(--accent-soft)] text-[var(--ink-strong)]" : ""}`,
                    })}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={BOOKING_URL}
                  className={buttonStyles({
                    variant: "secondary",
                    size: "sm",
                    className: "normal-case",
                  })}
                >
                  Book Now
                </Link>
              </li>
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className={buttonStyles({
              variant: "ghost",
              size: "sm",
              className:
                "ml-auto min-h-11 gap-2 normal-case text-[var(--ink-strong)] hover:text-[var(--ink-strong)] md:hidden",
            })}
            onClick={() => setMobileMenuOpen((current) => !current)}
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 block h-px w-4 bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-px w-4 bg-current transition-opacity duration-200 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[12px] block h-px w-4 bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-[var(--border-soft)] bg-[var(--surface)] md:hidden">
          <nav id="mobile-navigation" aria-label="Mobile primary" className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <ul className="grid gap-2">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    scroll={item.label !== "Brands"}
                    onClick={(event) => handleNavClick(event, item)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={buttonStyles({
                      variant: "ghost",
                      size: "md",
                      className: `min-h-11 w-full justify-start normal-case text-[var(--ink-strong)] ${pathname === item.href ? "bg-[var(--accent-soft)]" : ""}`,
                    })}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={BOOKING_URL}
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonStyles({
                    variant: "secondary",
                    size: "md",
                    className: "w-full justify-center normal-case",
                  })}
                >
                  Book Now
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
