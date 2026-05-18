import { SmoothScroll } from "@/components/smooth-scroll";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Studio Legale Picco Bellazzi | Busto Arsizio",
  description:
    "La tua serenità legale dal 1976. Studio legale a Busto Arsizio: diritto civile, penale, famiglia e lavoro.",
  openGraph: {
    title: "Studio Legale Picco Bellazzi",
    description: "La tua serenità legale, dal 1976.",
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <SmoothScroll>
          <div className="grain" aria-hidden />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
