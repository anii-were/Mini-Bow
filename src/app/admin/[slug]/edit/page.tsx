import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/ProductForm";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Edit product",
  description: "Edit a Mini Bow product.",
  robots: { index: false, follow: false },
};

export default async function EditProductPage(props: PageProps<"/admin/[slug]/edit">) {
  const { slug } = await props.params;
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <AdminHeader
        title={
          <>
            Edit <span className="text-gold">product</span>
          </>
        }
        subtitle={`Making changes to "${slug}". Save to publish.`}
        actions={<Button href="/admin" variant="white">← Dashboard</Button>}
      />
      <ProductForm slug={slug} />
    </div>
  );
}
