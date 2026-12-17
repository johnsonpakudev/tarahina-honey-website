import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ABYSSAL — Tarahina Honey | Chatham Islands",
  description:
    "Wildcrafted Tarahina honey from the Chatham Islands (Rēkohu)—beeswax-sealed, deep-sea matured, and harvested in a Varroa-free island sanctuary.",
  openGraph: {
    title: "ABYSSAL — Tarahina Honey | Chatham Islands",
    description:
      "Wildcrafted Tarahina honey from the Chatham Islands (Rēkohu)—beeswax-sealed, deep-sea matured, and harvested in a Varroa-free island sanctuary.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E1113",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-obsidian font-sans text-ivory antialiased">
        {children}
      </body>
    </html>
  );
}
