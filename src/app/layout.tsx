import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { EVENT_CONFIG } from "@/lib/event-config";
import { DesignThemeProvider } from "@/components/DesignThemeProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${EVENT_CONFIG.title} | ${EVENT_CONFIG.familyName}`,
  description: `You are cordially invited to the auspicious Grih Pravesh ceremony of ${EVENT_CONFIG.familyName} on ${EVENT_CONFIG.dateDisplay}. View event schedule, venue directions, live photo gallery, and leave your blessings.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="royal"
      className={`${playfair.variable} ${poppins.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#E67E22]/20 selection:text-[#7A1C1C]">
        <DesignThemeProvider>{children}</DesignThemeProvider>
      </body>
    </html>
  );
}
