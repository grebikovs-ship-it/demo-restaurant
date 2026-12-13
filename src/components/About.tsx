"use client";

import Image from "next/image";
import { Flame, Sprout, Wine, type LucideIcon } from "lucide-react";
import type { FeatureIcon } from "@/data/restaurant";
import { useRestaurant } from "@/context/LanguageContext";
import { kickerClass, sectionTitleClass } from "./styles";

const icons: Record<FeatureIcon, LucideIcon> = {
  flame: Flame,
  sprout: Sprout,
  wine: Wine,
};

export function About() {
  const { t } = useRestaurant();

  return (
    <section id="about" className="scroll-mt-24 px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className={kickerClass}>{t.about.kicker}</p>
          <h2 className={sectionTitleClass}>{t.about.title}</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{t.about.text}</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
          <Image
            src="/about.jpg"
            alt={t.about.imageAlt}
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-4 md:mt-16 md:grid-cols-3">
        {t.about.features.map((feature) => {
          const Icon = icons[feature.icon];
          return (
            <article
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-card p-6"
            >
              <Icon className="h-6 w-6 text-accent" aria-hidden />
              <h3 className="mt-5 font-display text-3xl leading-none text-foreground">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{feature.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
