import Link from "next/link";
import Image from "next/image";
import { BRAND, telUrl, whatsappUrl } from "@/lib/brand";
import { Container } from "@/components/ui/Container";
import { Camera, Share2, MessageCircle } from "lucide-react";

const FOOTER_SECTIONS = [
  {
    title: "দোকান",
    links: [
      { name: "সব পণ্য", href: "/shop" },
      { name: "নতুন পণ্য", href: "/shop?sort=newest" },
    ],
  },
  {
    title: "সহায়তা",
    links: [
      { name: "যোগাযোগ", href: "/contact" },
      { name: "ডেলিভারি ও রিটার্ন", href: "/shipping" },
    ],
  },
  {
    title: "আমাদের কথা",
    links: [
      { name: "পরিচিতি", href: "/about" },
      { name: "প্রাইভেসি", href: "/privacy-policy" },
      { name: "শর্তাবলী", href: "/terms" },
    ],
  },
];

export function Footer({ siteSettings = null }: { siteSettings?: any }) {
  return (
    <footer className="bg-background border-t border-border pt-8 md:pt-16 pb-6 md:pb-8">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-8 md:gap-12 mb-8 md:mb-16">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="mb-3 inline-flex items-center gap-3">
              <Image src="/logo.jpg" alt="" width={56} height={56} className="rounded-full border border-border" />
              <span className="text-2xl font-bold text-primary">{BRAND.name}</span>
            </Link>
            <p className="text-muted-foreground mb-3 max-w-sm">{BRAND.tagline} 🌿</p>
            <p className="text-sm mb-4 max-w-sm">
              📞 কল/হোয়াটসঅ্যাপ: <a href={telUrl} className="font-semibold underline">{BRAND.phone}</a>
              {" • "}
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp</a>
              <br />💬 Messenger-এও অর্ডার করতে পারেন
            </p>
            {(siteSettings?.instagramUrl || siteSettings?.facebookUrl) && (
              <div className="flex gap-4">
                {siteSettings?.instagramUrl && (
                  <a href={siteSettings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors">
                    <Camera className="w-5 h-5" />
                    <span className="sr-only">Instagram</span>
                  </a>
                )}
                {siteSettings?.facebookUrl && (
                  <a href={siteSettings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-foreground transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="sr-only">Facebook</span>
                  </a>
                )}
              </div>
            )}
            
            {(siteSettings?.contactEmail || siteSettings?.contactPhone || siteSettings?.whatsapp || siteSettings?.address) && (
              <div className="mt-6 text-sm text-muted-foreground space-y-2 max-w-xs">
                {siteSettings?.address && <p>{siteSettings.address}</p>}
                {siteSettings?.contactEmail && <p>Email: {siteSettings.contactEmail}</p>}
                {siteSettings?.contactPhone && <p>Phone: {siteSettings.contactPhone}</p>}
                {siteSettings?.whatsapp && <p>WhatsApp: {siteSettings.whatsapp}</p>}
              </div>
            )}
          </div>
          
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="col-span-1">
              <h3 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">{section.title}</h3>
              <ul className="space-y-2 md:space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {BRAND.name}। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex gap-4 mt-4 md:mt-0">
           
          </div>
        </div>
      </Container>
    </footer>
  );
}
