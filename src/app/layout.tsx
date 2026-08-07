import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = COMPANY.website;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BERYL Construction & Developers | Build. Invest. Grow.",
    template: "%s | BERYL Construction & Developers",
  },
  description:
    "Premium construction and real estate solutions in Bengaluru. Residential construction, luxury villas, property buying & selling, investment consulting, and turnkey projects with engineering excellence.",
  keywords: [
    "construction company Bengaluru",
    "real estate developers Bangalore",
    "luxury villa construction",
    "property buying Bangalore",
    "turnkey construction projects",
    "BERYL Construction",
    "residential construction Karnataka",
    "NRI property assistance",
  ],
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: COMPANY.name,
    title: "BERYL Construction & Developers | Build. Invest. Grow.",
    description:
      "Premium construction and real estate solutions in Bengaluru. From finding the right property to handing over your dream home.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BERYL Construction & Developers - Premium Construction & Real Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BERYL Construction & Developers | Build. Invest. Grow.",
    description:
      "Premium construction and real estate solutions in Bengaluru. Engineering excellence, transparent pricing, verified properties.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  description:
    "Premium construction and real estate solutions in Bengaluru, Karnataka.",
  url: COMPANY.website,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.9716,
    longitude: 77.5946,
  },
  areaServed: {
    "@type": "City",
    name: "Bengaluru",
  },
  priceRange: "$$",
  image: `${siteUrl}/og-image.jpg`,
  sameAs: [COMPANY.instagram, COMPANY.linkedin],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-beryl-bg font-sans text-beryl-text antialiased">
        {children}
      </body>
    </html>
  );
}
