import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/Archivo-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  preload: true,
});

const azeret = localFont({
  src: [
    { path: "./fonts/AzeretMono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/AzeretMono-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-azeret",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "VURT — Infrastructure for Intelligent Systems",
    template: "%s — VURT",
  },
  description: SITE.description,
  applicationName: "VURT",
  keywords: [
    "AI runtime infrastructure",
    "world state",
    "memory systems",
    "context infrastructure",
    "permissions",
    "model routing",
    "execution control",
    "agent safety",
    "observability",
  ],
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: "VURT",
    title: "VURT — Infrastructure for Intelligent Systems",
    description: SITE.description,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "VURT — Infrastructure for intelligent systems.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VURT — Infrastructure for Intelligent Systems",
    description: SITE.description,
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VURT",
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
  description: SITE.description,
  sameAs: [SITE.github],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${azeret.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-vurt focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
