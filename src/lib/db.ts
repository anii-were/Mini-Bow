import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

const RETRY_COOLDOWN_MS = 30_000;

interface CacheEntry {
  conn: mongoose.Mongoose | null;
  promise: Promise<mongoose.Mongoose> | null;
  failedAt: number | null;
}

const globalCache = globalThis as unknown as { __miniBowMongo?: CacheEntry };

const cache: CacheEntry = globalCache.__miniBowMongo ?? { conn: null, promise: null, failedAt: null };
globalCache.__miniBowMongo = cache;

export function hasMongoDb(): boolean {
  return typeof MONGODB_URI === "string" && MONGODB_URI.trim().length > 0;
}

export async function connectDb(): Promise<mongoose.Mongoose | null> {
  if (!hasMongoDb()) return null;
  if (cache.conn) return cache.conn;

  const now = Date.now();
  if (cache.failedAt && now - cache.failedAt < RETRY_COOLDOWN_MS) return null;

  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI as string, {
      serverSelectionTimeoutMS: 5000,
    });
  }

  try {
    cache.conn = await cache.promise;
    cache.failedAt = null;
    return cache.conn;
  } catch (err) {
    cache.promise = null;
    cache.failedAt = Date.now();
    console.warn(`[mini-bow] MongoDB connection failed: ${(err as Error).message}`);
    return null;
  }
}
