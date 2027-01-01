import { BRAND, telUrl, whatsappUrl } from "@/lib/brand";
import { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "আমাদের কথা | নিত্যায়ন",
  description: BRAND.description,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-primary">আমাদের কথা</h1>
          
          <div className="space-y-6 text-muted-foreground">
            <p className="text-lg text-foreground">আসসালামু আলাইকুম। {BRAND.name} — {BRAND.headline}</p>
            <p>{BRAND.intro}</p>
            <p>অর্ডার দিলে আমাদের টিম কল করে কনফার্ম করে। পণ্য হাতে পেয়ে টাকা দেবেন, আর আছে ৭ দিনের রিটার্ন সুবিধা।</p>
            <p>📞 কল/হোয়াটসঅ্যাপ: <a href={telUrl} className="underline">{BRAND.phone}</a> • 💬 Messenger-এও অর্ডার করতে পারেন</p>
            <a href={whatsappUrl()} className="inline-block rounded-full bg-glow px-6 py-3 font-semibold text-[#20150a]">WhatsApp-এ কথা বলুন</a>
          </div>
        </div>
      </Container>
    </div>
  );
}
