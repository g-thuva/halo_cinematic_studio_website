import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const manrope = localFont({
  src: [
    { path: "./fonts/manrope-regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/manrope-semibold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/playfair-italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Capture every precious moment`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Photographer",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.logo.src}`,
    telephone: siteConfig.contact.phoneIntl,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nelliady",
      addressCountry: "LK",
    },
  };

  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="flex min-h-dvh flex-col bg-white text-[#141414]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="skip-link"
        >
          Skip to content
        </a>

        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </MotionProvider>
      </body>
    </html>
  );
}
