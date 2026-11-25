import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const urbanist = localFont({
  variable: "--font-urbanist",
  display: "swap",
  src: [
    { path: "./fonts/Urbanist_400Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Urbanist_500Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Urbanist_600SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Urbanist_700Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Urbanist_800ExtraBold.ttf", weight: "800", style: "normal" },
  ],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://medmask.health";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F7FA" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1218" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Medmask",
  title: {
    default: "Medmask — Anonymous Healthcare for the Questions You're Afraid to Ask",
    template: "%s | Medmask",
  },
  description:
    "Private, judgment-free sexual and personal health guidance from verified clinicians. Ask sensitive health questions anonymously with TLS 1.3 encryption and zero identity tracking.",
  keywords: [
    "Medmask",
    "anonymous healthcare",
    "private medical consultation",
    "sexual health guidance",
    "confidential STI testing guide",
    "verified clinicians",
    "stigma-free healthcare",
    "privacy-first telehealth",
  ],
  authors: [{ name: "Medmask Health" }],
  creator: "Medmask Health",
  publisher: "Medmask Health",
  category: "Health & Medical",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/medmask-spark.png", type: "image/png" }],
    apple: [{ url: "/medmask-spark.png", type: "image/png" }],
    shortcut: ["/medmask-spark.png"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Medmask",
    title: "Medmask — Anonymous Healthcare for the Questions You're Afraid to Ask",
    description:
      "Ask sensitive health questions anonymously and receive verified clinical guidance — 100% private, encrypted, and judgment-free.",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "Medmask — Anonymous Healthcare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medmask — Anonymous Healthcare",
    description:
      "Private, judgment-free sexual and personal health guidance from verified clinicians. Zero identity tracking.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalOrganization",
      name: "Medmask",
      url: SITE_URL,
      logo: `${SITE_URL}/medmask-spark.png`,
      description:
        "Anonymous healthcare platform connecting patients with verified clinicians for confidential, judgment-free sexual and personal health guidance.",
      medicalSpecialty: "PrimaryCare",
    },
    {
      "@type": "WebApplication",
      name: "Medmask",
      url: SITE_URL,
      applicationCategory: "HealthApplication",
      operatingSystem: "iOS, Android, Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${urbanist.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
