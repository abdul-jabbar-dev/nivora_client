import { Banknote, PhoneCall, RotateCcw, Truck, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BRAND, DELIVERY, telUrl, whatsappUrl } from "@/lib/brand";

const POINTS = [
  { icon: Banknote, title: "ক্যাশ অন ডেলিভারি", text: "পণ্য হাতে পেয়ে টাকা দিন, আগে কিছু দিতে হয় না।" },
  { icon: Truck, title: "সারা বাংলাদেশে ডেলিভারি", text: `একই দিনে ৳${DELIVERY.sameday}, সারা দেশে ৳${DELIVERY.nationwide}।` },
  { icon: RotateCcw, title: "৭ দিনের রিটার্ন", text: "পণ্যে সমস্যা থাকলে ৭ দিনের মধ্যে জানান।" },
  { icon: PhoneCall, title: "কল করে কনফার্ম", text: "অর্ডারের পর আমরা ফোন করে ঠিকানা মিলিয়ে নিই।" },
];

export function PromiseStrip() {
  return (
    <section className="border-b border-border bg-paper">
      <Container>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 py-7">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left">
              <span className="rounded-2xl bg-primary/10 p-3 text-primary"><Icon className="h-5 w-5" /></span>
              <span>
                <strong className="block text-sm">{title}</strong>
                <span className="text-xs text-muted-foreground">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ContactBanner() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="mb-3 text-2xl md:text-4xl font-bold">কোন পণ্যটি নেবেন বুঝতে পারছেন না?</h2>
          <p className="mx-auto mb-7 max-w-lg opacity-85">ফোন করুন বা WhatsApp-এ লিখুন, পছন্দ করতে সাহায্য করব।</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={telUrl} className="inline-flex items-center gap-2 rounded-full bg-glow px-7 py-3 font-semibold text-[#20150a]">
              <Phone className="h-4 w-4" /> {BRAND.phone}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-7 py-3 font-semibold">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
