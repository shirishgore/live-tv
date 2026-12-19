import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import BottomDock from "@/components/BottomDock";
import AdSense from "@/components/AdSense";
import Analytics from "@/components/Analytics";
import AdSlot from "@/components/AdSlot";
import { getUiPrefs } from "@/lib/actions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://live-tv-puce.vercel.app"),
  title: "Kage TV — Live TV",
  description:
    "Watch free live TV channels from around the world. Public channels from iptv-org.",
  openGraph: {
    title: "Kage TV — Live TV",
    description:
      "Watch free live TV channels from around the world. Public channels from iptv-org.",
    url: "https://live-tv-puce.vercel.app",
    siteName: "Kage TV",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kage TV — Live TV",
    description:
      "Watch free live TV channels from around the world. Public channels from iptv-org.",
    images: ["/og-image.png"],
  },
};

// Every page is personalized (country + anonymous device prefs read from
// cookies), so nothing here can be statically prerendered.
export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  let accent = "#e10600";
  let country: string | null = null;
  let autoDetected = false;

  try {
    const prefs = await getUiPrefs();
    if (prefs?.accent) accent = prefs.accent;
    country = prefs?.country ?? null;
    autoDetected = Boolean(prefs?.autoDetected);
  } catch {
    // Prefs unavailable — fall back to defaults.
  }

  return (
    <html
      lang="en"
      style={{ "--accent": accent } as CSSProperties}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <AdSense />
        <Analytics />
      </head>
      <body className="flex min-h-full flex-col bg-[#0a0a0b] text-[#f2ede3]">
        <div className="bg-[#e10600] text-sm font-bold text-[#fff4ec]">
          <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-0.5 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span>Free live TV channels from the public iptv-org catalog</span>
            <span className="font-normal">No subscription. No sign-in. No app to install.</span>
          </div>
        </div>
        <Header country={country} autoDetected={autoDetected} />
        <main className="mx-auto w-full max-w-[1340px] flex-1 px-3 pb-32 sm:px-6">
          {children}
        </main>
        <div className="mx-auto w-full max-w-[1340px] px-3 sm:px-6">
          <AdSlot />
        </div>
        <footer className="border-t-[6px] border-[#e10600] px-3 pb-28 pt-11 sm:px-6">
          <div className="mx-auto grid w-full max-w-[1340px] gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mega text-[clamp(56px,7vw,96px)]">
                Kage <span className="text-[#e10600]">TV</span>
              </p>
              <p className="mt-4 max-w-[36em] text-sm text-[#b8b2a6]">
                Public channels from iptv-org. Kage TV does not host, upload,
                or store any video. Every stream plays directly from its
                broadcaster&apos;s own servers.
              </p>
              <p className="mt-3 max-w-[36em] text-sm text-[#b8b2a6]">
                Privacy in short: no accounts and no sign-in. This site uses
                Google Analytics 4 to count visits and Google AdSense for
                advertising. Full detail is on the Privacy page.
              </p>
            </div>
            <nav aria-label="Footer" className="flex flex-col gap-2.5 font-bold">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/genres" className="hover:underline">Genres</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/privacy" className="hover:underline">Privacy</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </nav>
          </div>
        </footer>
        <BottomDock />
      </body>
    </html>
  );
}
