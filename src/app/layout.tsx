import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { ScrollToTop, SiteHeader } from "@/components/interactions";
import "./globals.css";

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "JANNY — Places, people & the stories between",
    template: "%s — JANNY",
  },
  description:
    "A travel journal by Janny. Discover places, people and experiences through a different lens.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
