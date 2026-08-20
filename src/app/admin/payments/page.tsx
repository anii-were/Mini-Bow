import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import PaymentSettingsForm from "@/components/admin/PaymentSettingsForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Payment settings",
  description: "Configure Mini Bow payment gateways.",
  robots: { index: false, follow: false },
};

export default function AdminPaymentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <AdminHeader
        title={
          <>
            Payment <span className="text-gold">settings</span>
          </>
        }
        subtitle="Connect Razorpay, PayU, Paytm, Google Pay or Stripe and control them all from here."
      />

      <PaymentSettingsForm />
    </div>
  );
}
