import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { CategoryChips } from "@/components/categories/CategoryChips";
import type { Category } from "@/types/product";

interface Props {
  title: string;
  text: string;
  image?: string | null;
  breadcrumb: BreadcrumbItem[];
  categories: Category[];
  active?: string;
}

// The top of the shop and of each category, with that list's own picture.
export function ListingHero({ title, text, image, breadcrumb, categories, active }: Props) {
  return (
    <header className="relative overflow-hidden bg-blackout text-[#faf3e7]">
      <Image src={image || "/hero.webp"} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-blackout via-blackout/75 to-blackout/20" />
      <Container className="relative pt-32 pb-8 md:pt-40">
        <div className="[&_*]:!text-[#faf3e7]/80">
          <Breadcrumb items={breadcrumb} />
        </div>
        <h1 className="mt-6 text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-3 mb-8 max-w-xl text-base md:text-lg opacity-80">{text}</p>
        <CategoryChips categories={categories} active={active} />
      </Container>
    </header>
  );
}
