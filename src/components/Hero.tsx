"use client";

import Image from "next/image";
import { Flame } from "lucide-react";
import { useRestaurant } from "@/context/LanguageContext";
import { ghostButton, primaryButton } from "./styles";

export function Hero() {
  const { t, openBooking } = useRestaurant();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Image
        src="/hero.jpg"
        alt={t.hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_45%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,17,16,0.88)_0%,rgba(18,17,16,0.62)_46%,rgba(18,17,16,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,17,16,0.62)_0%,rgba(18,17,16,0.08)_34%,rgba(18,17,16,0.78)_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-28 pb-28 md:px-6 md:pt-32">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          <Flame className="h-3.5 w-3.5" aria-hidden />
          {t.hero.eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] text-balance text-foreground sm:text-6xl md:text-7xl">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#f5f2eb]/85 sm:text-lg">
          {t.hero.subtitle}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={openBooking} className={`${primaryButton} w-full sm:w-auto`}>
            {t.hero.book}
          </button>
          <a href="#menu" className={`${ghostButton} w-full sm:w-auto`}>
            {t.hero.viewMenu}
          </a>
        </div>
      </div>
    </section>
  );
}
