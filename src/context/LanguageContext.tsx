"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { copy, type Locale } from "@/data/restaurant";

type RestaurantContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof copy)[Locale];
  bookingOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
};

const RestaurantContext = createContext<RestaurantContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("lv");
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = useCallback(() => setBookingOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy[locale].meta.title;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: copy[locale],
      bookingOpen,
      openBooking,
      closeBooking,
    }),
    [locale, bookingOpen, openBooking, closeBooking],
  );

  return (
    <RestaurantContext.Provider value={value}>{children}</RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error("useRestaurant must be used within LanguageProvider");
  }
  return context;
}
