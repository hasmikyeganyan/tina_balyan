import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tina Balyan Beauty Club | Luxury Beauty Studio in Los Angeles",
  description:
    "Experience Hollywood-caliber glamour at Tina Balyan Beauty Club — premier luxury beauty salon offering bridal makeup, glam looks, hair styling, brows & lashes, and exclusive beauty treatments in Los Angeles.",
  keywords: [
    "Tina Balyan Beauty Club",
    "luxury beauty salon Los Angeles",
    "bridal makeup LA",
    "glamour makeup artist",
    "Armenian beauty studio",
    "Hollywood makeup artist",
    "brows and lashes LA",
    "hair styling Los Angeles",
    "beauty treatments LA",
  ],
  authors: [{ name: "Tina Balyan Beauty Club" }],
  openGraph: {
    title: "Tina Balyan Beauty Club | Luxury Beauty Studio",
    description:
      "Premier luxury beauty salon in Los Angeles — bridal, glam, hair, brows & lashes.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-soft-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
