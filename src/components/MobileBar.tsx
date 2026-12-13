"use client";

import { Phone } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { useRestaurant } from "@/context/LanguageContext";
import { ghostButton, primaryButton } from "./styles";

export function MobileBar() {
  const { t, openBooking } = useRestaurant();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#121110]/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={restaurant.phoneHref} className={`${ghostButton} w-full`}>
          <Phone className="h-4 w-4" aria-hidden />
          {t.mobile.call}
        </a>
        <button type="button" onClick={openBooking} className={`${primaryButton} w-full`}>
          {t.mobile.book}
        </button>
      </div>
    </div>
  );
}
