import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Product | নিত্যায়ন",
  description:
    "Looking for a specific product not yet in our store? Submit a request to নিত্যায়ন and we will source it for you.",
  alternates: {
    canonical: "/request-product",
  },
};

export default function RequestProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
