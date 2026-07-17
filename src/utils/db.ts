import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("Connection has been established");
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("❌ Error Connecting DB:", error.message);
    } else {
      console.error("❌ Unknown Error:", error);
    }
    process.exit(1);
  }
}
