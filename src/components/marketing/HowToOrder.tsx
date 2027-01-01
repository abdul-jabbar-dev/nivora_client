import { Container } from "@/components/ui/Container";
import { BRAND, DELIVERY, telUrl, whatsappUrl } from "@/lib/brand";

const STEPS = [
  ["১", "পণ্য বেছে নিন", "পছন্দের পণ্য কার্টে যোগ করুন।"],
  ["২", "ঠিকানা দিন", "নাম, মোবাইল নাম্বার আর ঠিকানা লিখে অর্ডার কনফার্ম করুন। লগইন লাগে না।"],
  ["৩", "হাতে পেয়ে টাকা দিন", "আমাদের টিম কল করে কনফার্ম করবে, তারপর ডেলিভারি।"],
];

const QUESTIONS = [
  ["ডেলিভারি চার্জ কত?", `ঢাকা সিটির ভিতরে ৳${DELIVERY.sameday}, ঢাকার বাইরে ৳${DELIVERY.nationwide}।`],
  ["টাকা কখন দিতে হবে?", "পণ্য হাতে পাওয়ার সময়। শুধুই ক্যাশ অন ডেলিভারি।"],
  ["পণ্য ফেরত দেওয়া যাবে?", `হ্যাঁ, ৭ দিনের রিটার্ন সুবিধা আছে। ${BRAND.phone} নাম্বারে জানান।`],
  ["সারা বাংলাদেশে ডেলিভারি হয়?", "হ্যাঁ, সারা বাংলাদেশে হোম ডেলিভারি দেওয়া হয়।"],
  ["ফোনে অর্ডার করা যাবে?", "হ্যাঁ, কল, হোয়াটসঅ্যাপ বা Messenger-এও অর্ডার করতে পারেন।"],
];

export function HowToOrder() {
  return (
    <section className="border-t border-border py-14 sm:py-20">
      <Container className="max-w-4xl">
        <h2 className="mb-8 text-center text-3xl font-bold text-primary">যেভাবে অর্ডার করবেন</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(([n, title, text]) => (
            <li key={n} className="rounded-3xl border border-border bg-paper p-6 text-center">
              <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-glow text-lg font-bold text-[#20150a]">{n}</span>
              <h3 className="mb-1 text-lg font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>

        <h2 className="mb-6 mt-16 text-center text-3xl font-bold text-primary">সাধারণ প্রশ্ন</h2>
        <div className="space-y-3">
          {QUESTIONS.map(([question, answer]) => (
            <details key={question} className="rounded-2xl border border-border bg-paper p-4">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-2 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a href={telUrl} className="rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground">📞 কল করুন</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#1f8f4d] px-7 py-3 font-semibold text-white">WhatsApp-এ জিজ্ঞেস করুন</a>
        </div>
      </Container>
    </section>
  );
}
