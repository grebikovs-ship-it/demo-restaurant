import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kastaņa & Uguns — autora virtuve Rīgā",
  description:
    "Autora restorāns Elizabetes ielā 45, Rīgā. Virtuve uz dzīvās uguns un sezonas produkti no Latvijas saimniecībām.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="lv" className={`${display.variable} ${sans.variable} h-full`}>
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
