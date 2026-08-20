import type { Metadata } from "next";
import TrackOrderClient from "@/components/track/TrackOrderClient";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Track Order",
  description: "Track your Mini Bow order.",
};

export default function TrackOrderPage() {
  return (
    <div className="bg-grad-blush-soft">
      <PageHero
        emoji="📦"
        eyebrow="Track your order"
        title={
          <>
            Where is my{" "}
            <span className="text-shimmer bg-gradient-to-r from-pink-dark via-pink to-gold bg-clip-text text-transparent">
              order?
            </span>
          </>
        }
        subtitle="Pop in your order number (from your confirmation) and follow the journey."
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pb-24 sm:px-6">
        <TrackOrderClient />
      </div>
    </div>
  );
}
