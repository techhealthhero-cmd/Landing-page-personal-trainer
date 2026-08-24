import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { coachConfig } from "@/config/coach";
import { content } from "@/content/content";
import { media } from "@/content/media";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const notoThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  display: "swap",
});

const seo = content.th.seo;

export const metadata: Metadata = {
  metadataBase: new URL(coachConfig.siteUrl),
  title: seo.title,
  description: seo.description,
  alternates: {
    canonical: "/",
    languages: {
      th: "/",
      en: "/",
    },
  },
  openGraph: {
    title: seo.ogTitle,
    description: seo.ogDescription,
    url: coachConfig.siteUrl,
    siteName: coachConfig.brandName,
    images: [{ url: media.ogImage, width: 1200, height: 630, alt: seo.ogTitle }],
    locale: "th_TH",
    alternateLocale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.ogTitle,
    description: seo.ogDescription,
    images: [media.ogImage],
  },
  keywords: [
    "personal trainer",
    "online coaching",
    "fitness coach Bangkok",
    "เทรนเนอร์ส่วนตัว",
    "โค้ชออนไลน์",
    "ลดไขมัน สร้างกล้ามเนื้อ",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: coachConfig.brandName,
    description: seo.description,
    url: coachConfig.siteUrl,
    telephone: coachConfig.phone,
    email: coachConfig.email,
    areaServed: coachConfig.location,
    address: {
      "@type": "PostalAddress",
      addressLocality: coachConfig.location,
    },
    sameAs: [coachConfig.instagram, coachConfig.line],
  };

  return (
    <html
      lang="th"
      className={`${inter.variable} ${jakarta.variable} ${notoThai.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
