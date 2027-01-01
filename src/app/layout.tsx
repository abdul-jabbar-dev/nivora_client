import type { Metadata, Viewport } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartSidebar } from "@/components/cart/CartSidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { ENV } from "@/lib/env";

import { getSiteUrl } from "@/lib/siteUrl";
import { BRAND } from "@/lib/brand";

const font = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });
const title = `${BRAND.name} — রিচার্জেবল LED ল্যাম্প ও হোম এসেনশিয়ালস | ক্যাশ অন ডেলিভারি`;

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#faf3e7",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
  keywords: ["নিত্যায়ন", "Nityayon", "রিচার্জেবল LED ল্যাম্প", "টেবিল ল্যাম্প", "অ্যালার্ম ঘড়ি", "ক্যাশ অন ডেলিভারি"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: siteUrl,
    siteName: BRAND.name,
    title,
    description: BRAND.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: BRAND.description,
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
  icons: {
    icon: "/icon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let navCategories = [];
  let allCategories = [];
  let siteSettings = null;

  try {
    const res = await fetch(`${ENV.NEXT_PUBLIC_API_URL}/products/categories`, {
      next: { revalidate: 60 } // cache for 60s
    });
    if (res.ok) {
      allCategories = await res.json();
      navCategories = allCategories.filter((c: any) => c.showNav);
    }
  } catch (e) {
    console.error("Failed to fetch categories for nav", e);
  }

  try {
    const res = await fetch(`${ENV.NEXT_PUBLIC_API_URL}/site-settings`, {
      next: { revalidate: 60 } // cache for 60s
    });
    if (res.ok) {
      siteSettings = await res.json();
    }
  } catch (e) {
    console.error("Failed to fetch site settings", e);
  }

  return (
    <html lang="bn">
      <body className={`${font.variable} font-sans antialiased`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar navCategories={navCategories} allCategories={allCategories} siteSettings={siteSettings} />
            <main className="flex-1 pb-16 md:pb-0">{children}</main>
            <Footer siteSettings={siteSettings} />
          </div>
          <BottomNav />
          <CartSidebar />
        </Providers>
      </body>
    </html>
  );
}
