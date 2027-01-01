import { StarRating } from "@/components/ui/StarRating";

interface ProductInfoProps {
  title: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  offerPrice?: number | null;
  discountExpiryDate?: string | null;
}

export function ProductInfo({
  title,
  brand,
  price,
  originalPrice,
  rating,
  reviewCount,
  isNew,
  offerPrice,
  discountExpiryDate,
}: ProductInfoProps) {
  const currentPrice = offerPrice ?? price;
  const oldPrice = offerPrice ? price : originalPrice;
  const discountAmount = oldPrice ? oldPrice - currentPrice : 0;
  
  return (
    <div className="flex flex-col gap-4">
      {/* Brand & Badges */}
      <div className="flex items-center gap-3">
        {brand && <span className="text-sm font-medium text-muted-foreground">{brand}</span>}
        {isNew && (
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground tracking-wide">
            নতুন
          </span>
        )}
      </div>

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">{title}</h1>

      {/* Reviews: shown once there is one */}
      {reviewCount > 0 && (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <StarRating rating={rating} size="sm" showNumber />
        </div>
        <div className="h-4 w-px bg-border" />
        <a href="#reviews" className="text-sm text-muted-foreground hover:text-foreground hover:underline transition-colors">
          {reviewCount} টি রিভিউ
        </a>
      </div>
      )}

      {/* Price */}
      <div className="mt-2 rounded-2xl border border-border bg-paper p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-4xl font-bold text-primary">৳{currentPrice.toLocaleString("en-US")}</span>
          {discountAmount > 0 && (
            <>
              <span className="text-lg text-muted-foreground line-through">৳{oldPrice!.toLocaleString("en-US")}</span>
              <span className="rounded-full bg-glow px-3 py-1 text-sm font-bold text-[#20150a]">
                ৳{discountAmount.toLocaleString("en-US")} সাশ্রয়
              </span>
            </>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">ক্যাশ অন ডেলিভারি · পণ্য হাতে পেয়ে টাকা দিন</p>
      </div>
    </div>
  );
}
