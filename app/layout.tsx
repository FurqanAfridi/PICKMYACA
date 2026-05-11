import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://primehealthaca.com"),
  title: {
    default: "PrimeHealthACA — Free ACA Marketplace Health Insurance Quotes",
    template: "%s | PrimeHealthACA",
  },
  description:
    "Compare ACA Marketplace plans and check your subsidy eligibility — free, in under 2 minutes.",
  keywords: [
    "ACA insurance",
    "Obamacare plans",
    "health insurance marketplace",
    "affordable care act",
    "subsidy eligibility",
    "free health insurance quote",
    "ACA enrollment",
    "PrimeHealthACA",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://primehealthaca.com",
    siteName: "PrimeHealthACA",
    title: "PrimeHealthACA — Free ACA Marketplace Health Insurance Quotes",
    description:
      "Compare ACA Marketplace plans and check your subsidy eligibility — free, in under 2 minutes.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PrimeHealthACA — Free ACA Marketplace Health Insurance Quotes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimeHealthACA — Free ACA Marketplace Health Insurance Quotes",
    description:
      "Compare ACA Marketplace plans and check your subsidy eligibility — free.",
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
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PrimeHealthACA",
  url: "https://primehealthaca.com",
  logo: "https://primehealthaca.com/logo.svg",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+18880000000",
    contactType: "customer service",
    availableLanguage: "English",
    hoursAvailable: "Mo-Fr 08:00-19:00",
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
