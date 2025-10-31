import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

type GlobalWithMongoose = typeof global & { mongooseConn?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } };

const globalWithMongoose = global as GlobalWithMongoose;

let cached = globalWithMongoose.mongooseConn;
if (!cached) {
  cached = globalWithMongoose.mongooseConn = { conn: null, promise: null };
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Add it to your .env.local file.");
  }
  if (cached!.conn) return cached!.conn;
  if (!cached!.promise) {
    cached!.promise = mongoose.connect(MONGODB_URI!, { dbName: process.env.MONGODB_DB || undefined });
  }
  cached!.conn = await cached!.promise;
  return cached!.conn;
}


