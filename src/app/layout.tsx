import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chinabox.ru"),
  title: "ChinaBox - доставка товаров из Китая в Россию",
  description:
    "Выкуп, проверка, фотоотчет и доставка товаров с Poizon, Goofish и Pinduoduo в любой город России за 7-20 дней.",
  keywords: [
    "ChinaBox",
    "доставка из Китая",
    "Poizon",
    "Goofish",
    "Pinduoduo",
    "выкуп товаров из Китая"
  ],
  applicationName: "ChinaBox",
  openGraph: {
    title: "ChinaBox - доставка из Китая",
    description:
      "Полный цикл заказа товаров из Китая: выкуп за 1 день, проверка, упаковка и доставка в РФ.",
    type: "website",
    locale: "ru_RU",
    siteName: "ChinaBox",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ChinaBox - доставка товаров из Китая в Россию"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "ChinaBox - доставка товаров из Китая",
    description:
      "Выкуп, проверка, фотоотчет и доставка товаров с Poizon, Goofish и Pinduoduo в РФ.",
    images: ["/opengraph-image"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${manrope.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
