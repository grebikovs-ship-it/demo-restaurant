"use client";

import { restaurant } from "@/data/restaurant";
import { useRestaurant } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useRestaurant();

  return (
    <footer className="border-t border-white/10 px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-4xl leading-none text-foreground">
            Kastaņa <span className="text-accent">&</span> Uguns
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
        </div>
        <div className="text-sm text-muted">
          <p>{restaurant.address}</p>
          <a
            href={restaurant.phoneHref}
            className="mt-1 inline-block text-foreground transition hover:text-accent"
          >
            {restaurant.phoneDisplay}
          </a>
          <p className="mt-4 text-xs">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
