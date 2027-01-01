import { Hero } from "@/components/hero/Hero";
import { Collection } from "@/components/products/Collection";
import { SpecialOffers } from "@/components/products/SpecialOffers";
import { UpcomingProducts } from "@/components/products/UpcomingProducts";

import { Newsletter } from "@/components/marketing/Newsletter";
import { RequestProductBanner } from "@/components/marketing/RequestProductBanner";
import { HowToOrder } from "@/components/marketing/HowToOrder";
import { getSiteUrl } from "@/lib/siteUrl";
import { BRAND } from "@/lib/brand";
import { Container } from "@/components/ui/Container";

export default function Home() {
  const siteUrl = getSiteUrl();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: BRAND.name,
        description: BRAND.description,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/shop?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: BRAND.name,
        alternateName: BRAND.nameEn,
        url: siteUrl,
        logo: `${siteUrl}/logo.jpg`,
        description: BRAND.description,
        address: {
          "@type": "PostalAddress",
          addressCountry: "BD",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: BRAND.phoneIntl,
          areaServed: "BD",
          availableLanguage: ["English", "Bengali"],
        },
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      {/* What the shop promises */}
      <section className="border-b border-border bg-paper py-6">
        <Container>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm font-semibold">
            <li>💵 ক্যাশ অন ডেলিভারি</li>
            <li>🚚 সারা বাংলাদেশে ডেলিভারি</li>
            <li>↩️ ৭ দিনের রিটার্ন সুবিধা</li>
            <li>📞 কল করে অর্ডার কনফার্ম</li>
          </ul>
        </Container>
      </section>
      <Collection />
      <UpcomingProducts />

      <SpecialOffers />
      <HowToOrder />
      <RequestProductBanner />

      <Newsletter />
    </div>
  );
}
