"use client";

import { useState } from "react";
import {
  categories,
  dishes,
  formatPortion,
  formatPrice,
  type BadgeId,
  type MenuFilter,
} from "@/data/restaurant";
import { useRestaurant } from "@/context/LanguageContext";
import { kickerClass, sectionTitleClass } from "./styles";

const filters: MenuFilter[] = ["all", ...categories];

const filledBadges = new Set<BadgeId>(["chef", "signature"]);

export function MenuSection() {
  const { locale, t } = useRestaurant();
  const [filter, setFilter] = useState<MenuFilter>("all");
  const visible = filter === "all" ? dishes : dishes.filter((dish) => dish.category === filter);

  return (
    <section id="menu" className="scroll-mt-24 bg-[#181613] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className={kickerClass}>{t.menu.kicker}</p>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className={sectionTitleClass}>{t.menu.title}</h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted md:pb-1">{t.menu.subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label={t.menu.title}
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1"
        >
          {filters.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "bg-accent text-[#1a1208]"
                    : "border border-white/10 text-muted hover:text-foreground"
                }`}
              >
                {t.menu.filters[item]}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((dish) => (
            <article
              key={dish.id}
              className="flex h-full flex-col rounded-3xl border border-white/10 bg-card p-5 transition hover:border-accent/40"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                {t.menu.filters[dish.category]}
              </p>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h3 className="font-display text-[1.75rem] leading-none text-foreground">
                  {dish.name[locale]}
                </h3>
                <p className="shrink-0 pt-1 text-sm font-semibold text-accent">
                  {formatPrice(dish.price)}
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{dish.description[locale]}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                <span className="text-xs tracking-wide text-muted/90">
                  {formatPortion(dish, locale)}
                </span>
                {dish.badges.map((badge) => (
                  <span
                    key={badge}
                    className={
                      filledBadges.has(badge)
                        ? "rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1a1208]"
                        : "rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
                    }
                  >
                    {t.menu.badges[badge]}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
