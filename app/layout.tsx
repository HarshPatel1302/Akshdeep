import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

import "./globals.css";

import { company } from "@/data/company";

import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const SITE_URL =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" &&
  process.env.NEXT_PUBLIC_SITE_URL.trim().length > 0
    ? process.env.NEXT_PUBLIC_SITE_URL.trim()
    : "https://www.akshdeepbuilders.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${company.shortName} | Premium Real Estate in Navi Mumbai`,
    template: `%s · ${company.shortName}`,
  },
  description:
    "Akshdeep Builder & Developer crafts premium residences across Kharghar and Navi Mumbai with MahaRERA compliant delivery, timeless design, and on-time possessions.",
  keywords: [
    "real estate Kharghar",
    "builders Navi Mumbai",
    "Akshdeep Builder",
    "Dinesh Choudhary",
    "1 BHK 2 BHK Kharghar",
    "premium apartments Panvel",
  ],
  openGraph: {
    title: "Akshdeep Builder & Developer | Premium Real Estate in Navi Mumbai",
    description:
      "Trusted builder-developer crafting premium residences across Kharghar & Navi Mumbai since 2003.",
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    images: [{ url: "/og-image.jpg", width: 1920, height: 1080, alt: "Akshdeep masterplan visual" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshdeep Builder & Developer | Navi Mumbai",
    description:
      "Trusted builder crafting homes across Kharghar & Navi Mumbai.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

function structuredData() {
  const streetAddress = `${company.address.line1}, ${company.address.line2}, ${company.address.line3}`;
  const phoneNumbers = company.phones.map((phone) =>
    phone.replace(/\s+/g, "").startsWith("+")
      ? phone.replace(/\s+/g, "")
      : `+${phone.replace(/\D+/g, "")}`,
  );

  const base = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "RealEstateAgent"],
    name: company.name,
    url: SITE_URL,
    telephone: phoneNumbers,
    email: company.email,
    foundingDate: String(company.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.pincode,
      addressCountry: company.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.0473,
      longitude: 73.0686,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Navi Mumbai, Maharashtra",
    },
    image: [`${SITE_URL}/og-image.jpg`],
    sameAs: [
      company.social.facebook,
      company.social.instagram,
      company.social.linkedin,
      company.social.youtube,
    ],
  };

  return base satisfies Record<string, unknown>;
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = structuredData();

  return (
    <html
      suppressHydrationWarning
      lang="en-IN"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}
      data-theme="dark"
    >
      <body>
        <Script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          id="akshdeep-business-jsonld"
          strategy="afterInteractive"
          type="application/ld+json"
        />

        <ThemeProvider>
          <SmoothScrollProvider>
            <PageTransition>
              <Loader />
              <ScrollProgress />
              <Navbar />
              <main className="min-h-[62vh] overflow-x-hidden" id="content">
                {children}
              </main>
              <Footer />
            </PageTransition>
          </SmoothScrollProvider>

          <CustomCursor />
          <Toaster closeButton duration={4600} position="top-center" richColors theme="dark" />
        </ThemeProvider>
      </body>
    </html>
  );
}
