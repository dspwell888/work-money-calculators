import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";

import { AdsProvider } from "@/components/ads";
import { PLAUSIBLE_DOMAIN } from "@/lib/legal";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Font files live in the repo: fetching them from Google at build time made
// deploys fail at random.

// Display face for headings and hero figures — high contrast, editorial.
const display = localFont({
  variable: "--font-display",
  src: [
    { path: "../fonts/instrument-serif-400.woff2", weight: "400", style: "normal" },
  ],
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

// UI and body. Plex has genuine character and excellent tabular figures.
const plexSans = localFont({
  variable: "--font-plex-sans",
  // One variable file; the design only uses 400 and 500.
  src: "../fonts/plex-sans-variable.woff2",
  weight: "400 500",
  display: "swap",
});

// Reserved for money in columns. Not preloaded: the prose pages never use it,
// and preloading it there earns a "preloaded but not used" penalty. The metric
// fallback keeps the swap from shifting layout on the calculator pages.
const plexMono = localFont({
  variable: "--font-plex-mono",
  src: [
    { path: "../fonts/plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Free Pay and Time Calculators`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Free, no-signup calculators for pay, raises, and working time. Everything runs in your browser.",
  applicationName: SITE_NAME,
};

const FOOTER_LINKS = [
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/opengraph-image.png`,
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        <a
          href="#main"
          className="sr-only rounded-sm bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>

        <AdsProvider>
          <header className="rule-b">
            <div className="mx-auto flex w-full max-w-5xl items-baseline justify-between gap-4 px-5 py-4 sm:px-8">
              <Link
                href="/"
                className="font-heading text-lg leading-none transition-opacity hover:opacity-70"
              >
                Pay Time Tools
              </Link>
              <span className="kicker hidden sm:block">Calculators</span>
            </div>
          </header>

          <main id="main" className="flex-1">
            {children}
          </main>

          <footer className="rule-t mt-20">
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-10 text-sm sm:px-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <p className="max-w-sm leading-relaxed text-muted-foreground">
                  Every calculator here runs entirely in your browser. No
                  account, no data sent anywhere, nothing stored.
                </p>
                <p className="max-w-sm leading-relaxed text-muted-foreground sm:justify-self-end">
                  Results are for general information only and are not
                  financial, tax, or legal advice.
                </p>
              </div>
              <nav
                aria-label="Site information"
                className="rule-t flex flex-wrap gap-x-6 gap-y-2 pt-6"
              >
                {FOOTER_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {l.label}
                  </Link>
                ))}
                <span className="ml-auto text-muted-foreground">
                  © {new Date().getFullYear()} {SITE_NAME}
                </span>
              </nav>
            </div>
          </footer>
        </AdsProvider>

        {PLAUSIBLE_DOMAIN && (
          // Cookie-free and does not track across sites, so it needs no gate.
          <Script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
