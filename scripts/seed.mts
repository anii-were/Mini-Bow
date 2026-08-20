import mongoose from "mongoose";
import { seedProducts } from "../src/lib/seed.mts";

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error(
    "MONGODB_URI is not set. Copy .env.local.example to .env.local and add your connection string."
  );
  process.exit(1);
}

const schema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.models.Product ?? mongoose.model("Product", schema);

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });

  const ops = seedProducts.map((p) => {
    const { id: _ignoredId, ...data } = p;
    return {
      updateOne: {
        filter: { slug: p.slug },
        update: {
          $set: {
            ...data,
            compareAtPrice: p.compareAtPrice ?? null,
            badge: p.badge ?? null,
          },
        },
        upsert: true,
      },
    };
  });

  const result = await Product.bulkWrite(ops);
  console.log(
    `Seeded ${seedProducts.length} products (inserted ${result.upsertedCount}, updated ${result.modifiedCount}).`
  );
} catch (err) {
  console.error("Seed failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
