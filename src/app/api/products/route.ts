import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { ProductModel, toProduct } from "@/lib/models/Product";
import { slugify } from "@/lib/utils";

export async function GET() {
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const docs = await ProductModel.find().sort({ createdAt: 1 });
  return NextResponse.json(
    docs.map((doc) => toProduct(doc.toObject() as Parameters<typeof toProduct>[0]))
  );
}

export async function POST(request: Request) {
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.price !== "number") {
    return NextResponse.json(
      { error: "name and price are required" },
      { status: 400 }
    );
  }

  const slug = typeof body.slug === "string" && body.slug.trim() ? body.slug.trim() : slugify(body.name);

  const existing = await ProductModel.findOne({ slug });
  if (existing) {
    return NextResponse.json({ error: `Product with slug "${slug}" already exists` }, { status: 409 });
  }

  const doc = await ProductModel.create({ ...body, slug });
  return NextResponse.json(
    toProduct(doc.toObject() as Parameters<typeof toProduct>[0]),
    { status: 201 }
  );
}
