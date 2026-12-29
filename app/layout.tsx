import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const nord = localFont({
  variable: "--font-nord",
  src: [
    { path: "../public/wh/fonts/NORD-Thin.woff2", weight: "100", style: "normal" },
    { path: "../public/wh/fonts/NORD-Light.woff2", weight: "200", style: "normal" },
    { path: "../public/wh/fonts/NORD-Book.woff2", weight: "300", style: "normal" },
    { path: "../public/wh/fonts/NORD-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/wh/fonts/NORD-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/wh/fonts/NORD-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/wh/fonts/NORD-Black.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IHK Dryfruits | Pure, Fresh & Naturally Delicious — Bhubaneswar",
  description:
    "International Hare Krishna Dryfruit (IHK Dryfruits) in Chandrasekharpur, Bhubaneswar. Direct UAE imports, premium dry fruits, nutrient-rich seeds, antioxidant berries, Ayurvedic essentials & festive gift packs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${nord.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1C140D] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
