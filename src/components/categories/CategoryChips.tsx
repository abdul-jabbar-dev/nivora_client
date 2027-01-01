import Link from "next/link";
import type { Category } from "@/types/product";
import { cn } from "@/lib/utils";

export function CategoryChips({ categories, active }: { categories: Category[]; active?: string }) {
  const used = categories.filter((c) => (c.productCount ?? 1) > 0);
  if (!used.length) return null;
  const chip = (href: string, label: string, on: boolean) => (
    <Link
      key={href}
      href={href}
      className={cn(
        "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
        on ? "border-glow bg-glow text-[#20150a]" : "border-white/25 hover:bg-white/10",
      )}
    >
      {label}
    </Link>
  );
  return (
    <nav aria-label="ক্যাটাগরি" className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
      {chip("/shop", "সব পণ্য", !active)}
      {used.map((c) => chip(`/category/${c.slug}`, c.name, active?.toLowerCase() === c.slug.toLowerCase()))}
    </nav>
  );
}
