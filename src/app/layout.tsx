import type { Metadata } from "next";
import { Host_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-spectr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-spectr-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Business plan · Spectr IRIS",
  description:
    "GTM and account plans for selling Spectr IRIS machine vision (jam, overspill, fire/smoke) to Norwegian industrial plants.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nb"
      className={`${hostGrotesk.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#f3f3f4] font-sans text-[#1e1f2b] tracking-[-0.02em]">
        {children}
      </body>
    </html>
  );
}
