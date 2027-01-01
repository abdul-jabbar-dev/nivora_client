import { BRAND, telUrl, whatsappUrl } from "@/lib/brand";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "ডেলিভারি ও রিটার্ন | নিত্যায়ন",
  description: BRAND.description,
  alternates: {
    canonical: "/shipping",
  },
};

export default async function ShippingPage() {
  let siteSettings = null;
  try {
    const res = await fetch(`${ENV.NEXT_PUBLIC_API_URL}/site-settings`, {
      next: { revalidate: 60 }
    });
    if (res.ok) {
      siteSettings = await res.json();
    }
  } catch (e) {
    console.error("Failed to fetch site settings", e);
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-primary">ডেলিভারি ও রিটার্ন</h1>
          
          <div className="space-y-6 text-muted-foreground">
            <h2 className="text-2xl font-semibold text-foreground">ডেলিভারি চার্জ</h2>
            <ul className="list-disc pl-6 text-foreground">
              <li>ঢাকা সিটির ভিতরে: ৳৭০</li>
              <li>ঢাকার বাইরে: ৳১২০</li>
            </ul>
            {siteSettings?.freeShippingThreshold > 0 && <p>৳{siteSettings.freeShippingThreshold} বা তার বেশি অর্ডারে ডেলিভারি ফ্রি।</p>}
            <h2 className="text-2xl font-semibold text-foreground">পেমেন্ট</h2>
            <p>শুধুই ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে টাকা দেবেন।</p>
            <h2 className="text-2xl font-semibold text-foreground">রিটার্ন</h2>
            <p>৭ দিনের রিটার্ন সুবিধা আছে। রিটার্নের জন্য <a href={telUrl} className="underline">{BRAND.phone}</a> নাম্বারে কল বা হোয়াটসঅ্যাপ করুন।</p>
          </div>
        </div>
      </Container>
    </div>
  );
}
