import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { ProductModel } from "@/lib/models/Product";
import { seedProducts } from "@/lib/seed.mts";

export async function POST() {
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const ops = seedProducts.map((p) => {
    const { id: _ignoredId, ...data } = p;
    return {
      updateOne: {
        filter: { slug: p.slug },
        update: { $set: { ...data, compareAtPrice: p.compareAtPrice ?? null, badge: p.badge ?? null } },
        upsert: true,
      },
    };
  });

  const result = await ProductModel.bulkWrite(ops);

  return NextResponse.json({
    seeded: result.upsertedCount,
    updated: result.modifiedCount,
    total: await ProductModel.countDocuments(),
  });
}
