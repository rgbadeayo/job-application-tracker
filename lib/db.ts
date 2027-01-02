import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

declare global {
  var mongoosePromise: Promise<typeof mongoose> | null |  undefined;
}

export default async function dbConnect() {
  if(!MONGODB_URI) {
    throw new Error("Provide the MONGODB_URI in the .env file");
  }

  global.mongoosePromise ??= mongoose.connect(MONGODB_URI).catch((error)=> {
    global.mongoosePromise = null;
    throw error;
  });

  return global.mongoosePromise;
}