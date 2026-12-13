"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { locales, restaurant } from "@/data/restaurant";
import { useRestaurant } from "@/context/LanguageContext";
import { primaryButton } from "./styles";

const links = [
  ["about", "#about"],
  ["menu", "#menu"],
  ["atmosphere", "#atmosphere"],
  ["contacts", "#contacts"],
] as const;

export function Header() {
  const { locale, setLocale, t, openBooking } = useRestaurant();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeAnd = (action?: () => void) => {
    setOpen(false);
    action?.();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open
          ? "border-b border-white/10 bg-[#121110]/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#121110]/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:h-20 md:px-6">
        <a
          href="#top"
          className="font-display text-[1.05rem] leading-none tracking-tight text-foreground sm:text-[1.65rem]"
        >
          {restaurant.name.split("&")[0]}
          <span className="text-accent">&</span>
          {restaurant.name.split("&")[1]}
        </a>

        <nav className="ml-auto hidden items-center gap-7 md:flex">
          {links.map(([key, href]) => (
            <a
              key={key}
              href={href}
              className="text-sm text-muted transition hover:text-foreground"
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-6">
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex items-center text-[11px] font-semibold tracking-[0.14em] sm:text-xs"
          >
            {locales.map((code, index) => (
              <span key={code} className="flex items-center">
                {index > 0 && (
                  <span className="px-1 text-white/25 sm:px-1.5" aria-hidden>
                    |
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={locale === code}
                  className={`cursor-pointer transition ${
                    locale === code ? "text-accent" : "text-muted hover:text-foreground"
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              </span>
            ))}
          </div>

          <div className="hidden md:block">
            <button type="button" onClick={openBooking} className={`${primaryButton} px-4 py-2.5`}>
              {t.nav.book}
            </button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-foreground md:hidden"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-4 py-3 md:hidden" aria-label={t.nav.open}>
          <div className="flex flex-col">
            {links.map(([key, href]) => (
              <a
                key={key}
                href={href}
                onClick={() => closeAnd()}
                className="border-b border-white/10 py-3 text-base text-foreground"
              >
                {t.nav[key]}
              </a>
            ))}
            <button
              type="button"
              onClick={() => closeAnd(openBooking)}
              className={`${primaryButton} mt-4 w-full`}
            >
              {t.nav.book}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
