"use client";

import { useRestaurant, LanguageProvider } from "@/context/LanguageContext";
import { About } from "./About";
import { BookingModal } from "./BookingModal";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { MenuSection } from "./MenuSection";
import { MobileBar } from "./MobileBar";
import { Reviews } from "./Reviews";

export function RestaurantApp() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}

function Site() {
  const { bookingOpen, t } = useRestaurant();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-[#1a1208]"
      >
        {t.nav.skip}
      </a>
      <div inert={bookingOpen}>
        <Header />
        <main id="main">
          <Hero />
          <About />
          <MenuSection />
          <Reviews />
          <Contact />
        </main>
        <Footer />
        <MobileBar />
      </div>
      <BookingModal />
    </>
  );
}
