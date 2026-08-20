import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { ProductModel, toProduct } from "@/lib/models/Product";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: Props) {
  const { slug } = await params;
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const doc = await ProductModel.findOne({ slug });
  if (!doc) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json(toProduct(doc.toObject() as Parameters<typeof toProduct>[0]));
}

export async function PUT(request: Request, { params }: Props) {
  const { slug } = await params;
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  try {
    const doc = await ProductModel.findOneAndUpdate({ slug }, body, { new: true });
    if (!doc) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(toProduct(doc.toObject() as Parameters<typeof toProduct>[0]));
  } catch (err) {
    if ((err as { code?: number }).code === 11000) {
      return NextResponse.json(
        { error: `A product with that slug already exists` },
        { status: 409 }
      );
    }
    throw err;
  }
}

export async function DELETE(_request: Request, { params }: Props) {
  const { slug } = await params;
  const conn = await connectDb();
  if (!conn) {
    return NextResponse.json({ error: "Database not connected" }, { status: 503 });
  }
  const doc = await ProductModel.findOneAndDelete({ slug });
  if (!doc) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json({ deleted: true, slug });
}
