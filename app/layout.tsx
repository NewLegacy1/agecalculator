import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import {
  DEFAULT_META_DESCRIPTION,
  SITE_NAME,
  calculatorKeywordMap,
} from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | Free Age And Due Date Calculators`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_META_DESCRIPTION,
  keywords: [...calculatorKeywordMap.home],
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Free Age And Due Date Calculators`,
    description: DEFAULT_META_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Free Age And Due Date Calculators`,
    description: DEFAULT_META_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased bg-[var(--background)] text-[var(--foreground)]">
        <header className="w-full border-b border-[var(--border)] bg-white/80 backdrop-blur-sm sticky top-0 z-10">
          <nav
            className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              className="font-semibold text-[var(--primary)] text-lg tracking-tight hover:opacity-80 transition-opacity"
            >
              CalcLife
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium text-[var(--muted)]">
              <Link
                href="/age"
                className="hover:text-[var(--primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
              >
                Age Calculator
              </Link>
              <Link
                href="/pregnancy"
                className="hover:text-[var(--primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
              >
                Pregnancy
              </Link>
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-[var(--border)] bg-white/60 py-6 text-center text-xs text-[var(--muted)]">
          <p>
            CalcLife &mdash; All calculations are for informational purposes
            only.
          </p>
        </footer>
      </body>
    </html>
  );
}
