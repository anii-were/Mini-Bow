import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/ProductForm";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "New product",
  description: "Create a new Mini Bow product.",
  robots: { index: false, follow: false },
};

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <AdminHeader
        title={
          <>
            New <span className="text-gold">product</span>
          </>
        }
        subtitle="Fill in the details and hit create — your cutie goes live in the shop."
        actions={<Button href="/admin" variant="white">← Dashboard</Button>}
      />
      <ProductForm />
    </div>
  );
}
