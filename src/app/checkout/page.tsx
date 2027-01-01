"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/useAuthStore";
import { authHeader } from "@/lib/authHeader";
import { BRAND, DELIVERY, orderWhatsAppUrl, telUrl } from "@/lib/brand";
import { ENV } from "@/lib/env";

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const { user, session } = useAuthStore();
  
  const [formData, setFormData] = useState({
    customerName: '',
    address: '',
    phoneNumber: ''
  });
  const [isMounted, setIsMounted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState<{ ref: string; whatsapp: string } | null>(null);
  const [shippingMethod, setShippingMethod] = useState<'sameday' | 'nationwide'>('sameday');
  const [freeFrom, setFreeFrom] = useState(0);
  // The shop's WhatsApp number from the dashboard, and whether the API already sends orders there.
  const [shop, setShop] = useState<{ whatsapp?: string; whatsappApi?: boolean }>({});

  useEffect(() => {
    setIsMounted(true);
    const fetchSiteSettings = async () => {
      try {
        const response = await fetch(`${ENV.NEXT_PUBLIC_API_URL}/site-settings`);
        if (response.ok) {
          const settings = await response.json();
          setFreeFrom(settings?.freeShippingThreshold || 0);
          setShop(settings || {});
        }
      } catch (err) {
        console.error('Failed to fetch site settings', err);
      }
    };
    fetchSiteSettings();
  }, []);

  // Offers start and end after a product was put in the cart.
  useEffect(() => {
    useCartStore.getState().refreshPrices();
  }, []);

  // A logged-in customer does not type the same things again.
  useEffect(() => {
    if (!session) return;
    authHeader()
      .then((headers) => fetch(`${ENV.NEXT_PUBLIC_API_URL}/users/profile`, { headers }))
      .then((r) => (r.ok ? r.json() : null))
      .then((profile) => {
        if (!profile) return;
        setFormData((prev) => ({
          customerName: prev.customerName || [profile.firstName, profile.lastName].filter(Boolean).join(' '),
          phoneNumber: prev.phoneNumber || profile.phoneNumber || '',
          address: prev.address || profile.address || '',
        }));
      })
      .catch((err) => console.error('Failed to fetch profile', err));
  }, [session]);

  // The form is long: bring the thank-you into view.
  useEffect(() => {
    if (order) window.scrollTo(0, 0);
  }, [order]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const subtotal = getCartTotal();
  const shipping = freeFrom > 0 && subtotal >= freeFrom ? 0 : DELIVERY[shippingMethod];
  const total = subtotal + shipping;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsProcessing(true);
    // Opened during the click, or the browser blocks it after the wait.
    const chat = shop.whatsappApi ? null : window.open('', '_blank');

    try {
      const response = await fetch(`${ENV.NEXT_PUBLIC_API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(await authHeader()) },
        body: JSON.stringify({
          ...formData,
          paymentMethod: 'cod',
          shippingMethod,
          items: items.map(item => ({
            productId: item.product.id,
            variant: item.variant,
            quantity: item.quantity
          })),
        }),
      });
      const created = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(response.status === 429 ? 'অল্প সময়ে অনেক অর্ডার হয়েছে, একটু পরে চেষ্টা করুন বা কল করুন।' : created.message || '');
      }

      const ref = `NTY-${created.id.slice(-6).toUpperCase()}`;
      const whatsapp = orderWhatsAppUrl({
        ref,
        number: shop.whatsapp,
        time: created.createdAt,
        name: created.customerName,
        phone: created.phoneNumber,
        address: created.address,
        area: shippingMethod === 'sameday' ? 'ঢাকা সিটির ভিতরে' : 'ঢাকার বাইরে',
        lines: created.items.map((item: any) => ({
          name: item.product.name,
          variant: item.variant || undefined,
          quantity: item.quantity,
          price: item.price,
        })),
        delivery: created.total - created.items.reduce((sum: number, i: any) => sum + i.price * i.quantity, 0),
        total: created.total,
      });
      if (chat) chat.location.href = whatsapp;
      setOrder({ ref, whatsapp });
      clearCart();
    } catch (err) {
      chat?.close();
      console.error('Checkout failed', err);
      setError((err as Error).message || 'অর্ডার পাঠানো যায়নি। আবার চেষ্টা করুন অথবা কল করুন।');
    } finally {
      setIsProcessing(false);
    }
  };

  const field = 'w-full rounded-xl border border-border bg-background px-4 py-3 text-base outline-none focus:ring-2 focus:ring-glow';

  if (!isMounted) return null;

  if (order) {
    return (
      <div className="min-h-screen pt-28 pb-20">
        <Container className="max-w-xl text-center">
          <div className="rounded-3xl bg-paper border border-border shadow-xl p-8">
            <h1 className="text-2xl font-bold mb-3">❤️ ধন্যবাদ! আমাদের ওপর আস্থা রাখার জন্য</h1>
            <p className="inline-block rounded-lg bg-muted px-4 py-2 font-semibold mb-4">Order ID: {order.ref}</p>
            <p className="mb-4">📦 অর্ডারটি আমরা পেয়ে গেছি! আপনার প্রোডাক্ট এখন দোরগোড়ায় পৌঁছানোর পথে।</p>
            <ul className="mx-auto mb-6 inline-block text-left space-y-1">
              <li>✅ আপনার অর্ডার রেকর্ড করা হয়েছে</li>
              <li>📞 আমাদের টিম শীঘ্রই কল করে কনফার্ম করবে</li>
              <li>🚚 কনফার্মের পর ডেলিভারি শুরু হবে</li>
              <li>💵 পেমেন্ট — হাতে পেয়ে ক্যাশ অন ডেলিভারি</li>
            </ul>
            <a href={order.whatsapp} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-[#1f8f4d] px-6 py-3 font-semibold text-white mb-3">
              WhatsApp-এ অর্ডারের কপি পাঠান
            </a>
            <Link href="/shop" className="block rounded-full bg-glow px-6 py-3 font-semibold text-[#20150a]">আরেকটা অর্ডার করুন</Link>
            {user && <Link href="/orders" className="mt-4 inline-block underline">আমার অর্ডার দেখুন</Link>}
          </div>
        </Container>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <Container className="max-w-xl text-center">
          <h1 className="text-3xl font-bold mb-4">আপনার কার্ট খালি</h1>
          <p className="text-muted-foreground mb-8">অর্ডার করতে আগে কার্টে পণ্য যোগ করুন।</p>
          <Link href="/shop"><Button size="lg">পণ্য দেখুন</Button></Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-16">
      <Container className="max-w-2xl">
        <div className="text-center mb-6">
          <p className="text-sm font-semibold text-coral">অর্ডার ফর্ম</p>
          <h1 className="text-3xl font-bold text-primary">মাত্র ৩০ সেকেন্ডে অর্ডার করুন</h1>
          <p className="text-muted-foreground">নাম, ঠিকানা আর নাম্বার দিন — বাকিটা আমরা সামলে নেব। কল করে কনফার্ম করা হবে।</p>
        </div>

        <form onSubmit={handleCheckout} className="rounded-3xl bg-paper border border-border shadow-xl p-5 sm:p-9 space-y-5">
          <div>
            <p className="font-semibold mb-2">আপনার অর্ডার</p>
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <Image src={item.product.imageUrl} alt="" width={56} height={56} className="h-14 w-14 rounded-lg object-cover border border-border" />
                  <span className="flex-1 text-sm">
                    {item.product.name} × {item.quantity}
                    {item.variant && <span className="block text-xs text-muted-foreground">{item.variant}</span>}
                  </span>
                  <span className="font-semibold">৳{(item.product.offerPrice ?? item.product.price) * item.quantity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">আপনার নাম
              <input id="customerName" required maxLength={100} autoComplete="name" value={formData.customerName} onChange={handleChange} className={`mt-1 ${field}`} />
            </label>
            <label className="block text-sm font-semibold">মোবাইল নাম্বার
              <input id="phoneNumber" required type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" value={formData.phoneNumber} onChange={handleChange} className={`mt-1 ${field}`} />
            </label>
          </div>
          <label className="block text-sm font-semibold">সম্পূর্ণ ঠিকানা
            <textarea id="address" required rows={3} maxLength={500} autoComplete="street-address" value={formData.address} onChange={handleChange} className={`mt-1 ${field}`} />
          </label>

          <fieldset>
            <legend className="text-sm font-semibold mb-2">ডেলিভারি এলাকা</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {([['sameday', 'ঢাকা সিটির ভিতরে (৳৭০)'], ['nationwide', 'ঢাকার বাইরে (৳১২০)']] as const).map(([value, label]) => (
                <label key={value} className={`flex items-center gap-2 rounded-xl border p-3 cursor-pointer ${shippingMethod === value ? 'border-glow ring-1 ring-glow' : 'border-border'}`}>
                  <input type="radio" name="shippingMethod" checked={shippingMethod === value} onChange={() => setShippingMethod(value)} className="accent-primary" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <dl className="space-y-1 border-t border-border pt-4">
            <div className="flex justify-between"><dt>প্রোডাক্ট মূল্য</dt><dd>৳{subtotal}</dd></div>
            <div className="flex justify-between"><dt>ডেলিভারি চার্জ</dt><dd>{shipping === 0 ? 'ফ্রি' : `৳${shipping}`}</dd></div>
            <div className="flex justify-between text-xl font-bold text-primary"><dt>সর্বমোট</dt><dd>৳{total}</dd></div>
          </dl>

          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error} <a href={telUrl} className="underline">{BRAND.phone}</a></p>}

          <button type="submit" disabled={isProcessing} className="w-full rounded-full bg-glow py-4 text-lg font-bold text-[#20150a] disabled:opacity-60">
            {isProcessing ? 'পাঠানো হচ্ছে...' : '✅ অর্ডার কনফার্ম করুন'}
          </button>
          <p className="text-center text-xs text-muted-foreground">অর্ডার দিলে আমাদের টিম কল করে কনফার্ম করবে। পেমেন্ট — শুধুই ক্যাশ অন ডেলিভারি।</p>
        </form>
      </Container>
    </div>
  );
}
