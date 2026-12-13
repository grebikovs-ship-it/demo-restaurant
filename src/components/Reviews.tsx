"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { useRestaurant } from "@/context/LanguageContext";
import { kickerClass, sectionTitleClass } from "./styles";

function Stars({ label }: { label: string }) {
  return (
    <div className="flex gap-1" role="img" aria-label={label}>
      {Array.from({ length: 4 }, (_, index) => (
        <Star key={index} className="h-4 w-4 fill-accent text-accent" aria-hidden />
      ))}
      <span className="relative inline-flex h-4 w-4" aria-hidden>
        <Star className="h-4 w-4 text-accent/35" />
        <span className="absolute inset-0 overflow-hidden" style={{ width: "90%" }}>
          <Star className="h-4 w-4 fill-accent text-accent" />
        </span>
      </span>
    </div>
  );
}

export function Reviews() {
  const { t } = useRestaurant();

  return (
    <section id="atmosphere" className="scroll-mt-24">
      <div className="relative min-h-[72svh] overflow-hidden">
        <Image
          src="/atmosphere.jpg"
          alt={t.atmosphere.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,17,16,0.28)_0%,rgba(18,17,16,0.38)_48%,#121110_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[72svh] max-w-4xl flex-col items-center justify-center px-4 py-28 text-center">
          <p className={kickerClass}>{t.atmosphere.kicker}</p>
          <blockquote className="mt-6 font-display text-4xl leading-[1.05] text-balance text-foreground sm:text-5xl md:text-6xl">
            {t.atmosphere.quote}
          </blockquote>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className={sectionTitleClass}>{t.reviews.title}</h2>
          <div className="rounded-3xl border border-white/10 bg-card px-5 py-4">
            <div className="flex items-end gap-3">
              <p className="font-display text-6xl leading-none text-foreground">{t.reviews.score}</p>
              <p className="pb-1 text-sm text-muted">{t.reviews.outOf}</p>
            </div>
            <div className="mt-3">
              <Stars label={t.reviews.scoreLabel} />
            </div>
            <p className="mt-2 text-sm text-muted">{t.reviews.source}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {t.reviews.items.map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col rounded-3xl border border-white/10 bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 font-display text-xl text-accent">
                  {review.name.slice(0, 1)}
                </span>
                <figcaption>
                  <p className="font-medium text-foreground">{review.name}</p>
                  <p className="text-xs text-muted">{review.meta}</p>
                </figcaption>
              </div>
              <blockquote className="mt-5 text-sm leading-relaxed text-[#f5f2eb]/88">
                “{review.text}”
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
