import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { S } from "@/components/T";
import { CityProvider } from "@/context/CityContext";
import { LanguageProvider, languageBootScript } from "@/context/LanguageContext";
import { SITE, SITE_URL } from "@/lib/site";

// Fonts ship from npm (@fontsource) and are self-hosted by next/font: no request
// to Google at build or run time, so builds work offline and the CSP stays 'self'.
// The Urdu font is NOT preloaded: browsers only download it once Urdu text is
// actually visible, so English readers never pay for it.
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

const nastaliq = localFont({
  src: [
    { path: "../../node_modules/@fontsource/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-700-normal.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-nastaliq",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.titleEn,
    template: "%s | NoChakkar.com",
  },
  description: SITE.descriptionEn,
  applicationName: SITE.name,
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }, { url: "/icons/icon-192.png", sizes: "192x192" }],
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: { capable: true, title: "NoChakkar", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.titleEn,
    description: SITE.descriptionEn,
    locale: "en_PK",
    alternateLocale: ["ur_PK"],
    url: SITE_URL,
  },
  twitter: { card: "summary" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-lang="en"
      className={`${inter.variable} ${nastaliq.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets lang/dir before first paint so Urdu readers never see an LTR flash. */}
        <script dangerouslySetInnerHTML={{ __html: languageBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#main" className="skip-link">
          <S k="skipToContent" />
        </a>
        <LanguageProvider>
          <CityProvider>
            <SiteChrome nav={<Navbar />} footer={<Footer />}>
              {children}
            </SiteChrome>
          </CityProvider>
        </LanguageProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
