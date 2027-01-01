import { Banknote, PhoneCall, RefreshCcw } from "lucide-react";

const PROMISES = [
  [Banknote, "ক্যাশ অন ডেলিভারি", "পণ্য হাতে পেয়ে টাকা দিন"],
  [PhoneCall, "কল করে কনফার্ম", "অর্ডারের পর আমরা ফোন করব"],
  [RefreshCcw, "৭ দিনের রিটার্ন", "সমস্যা হলে ফেরত দেওয়ার সুবিধা"],
] as const;

export function TrustFeatures() {
  return (
    <div className="grid grid-cols-3 gap-3 py-6">
      {PROMISES.map(([Icon, title, text]) => (
        <div key={title} className="rounded-xl border border-border bg-paper p-3 text-center">
          <Icon className="mx-auto mb-2 h-5 w-5 text-primary" />
          <h4 className="text-sm font-semibold">{title}</h4>
          <p className="mt-1 text-xs text-muted-foreground">{text}</p>
        </div>
      ))}
    </div>
  );
}
