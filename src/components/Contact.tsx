"use client";

import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { useRestaurant } from "@/context/LanguageContext";
import { ghostButton, kickerClass, sectionTitleClass } from "./styles";

export function Contact() {
  const { t } = useRestaurant();

  return (
    <section id="contacts" className="scroll-mt-24 bg-[#181613] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className={kickerClass}>{t.contact.kicker}</p>
          <h2 className={sectionTitleClass}>{t.contact.title}</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{t.contact.text}</p>

          <dl className="mt-8 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {t.contact.addressLabel}
                </dt>
                <dd className="mt-1 font-display text-3xl text-foreground">{restaurant.address}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {t.contact.hoursLabel}
                </dt>
                <dd className="mt-2 space-y-1.5">
                  {t.contact.hours.map((row) => (
                    <p key={row.days} className="flex flex-wrap gap-x-3 text-sm">
                      <span className="text-foreground">{row.days}</span>
                      <span className="text-muted">{row.time}</span>
                    </p>
                  ))}
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {t.contact.phoneLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={restaurant.phoneHref}
                    className="font-display text-3xl text-accent transition hover:text-[#e4ae68]"
                  >
                    {restaurant.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-white/10 bg-card p-6 md:p-8">
          <h3 className="font-display text-4xl leading-none text-foreground">{t.contact.cardTitle}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{restaurant.address}</p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={restaurant.mapsHref}
              target="_blank"
              rel="noreferrer"
              className={`${ghostButton} w-full`}
            >
              <Navigation className="h-4 w-4" aria-hidden />
              {t.contact.route}
            </a>
            <a
              href={restaurant.woltHref}
              target="_blank"
              rel="noreferrer"
              className={`${ghostButton} w-full`}
            >
              {t.contact.wolt}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={restaurant.boltHref}
              target="_blank"
              rel="noreferrer"
              className={`${ghostButton} w-full`}
            >
              {t.contact.bolt}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
