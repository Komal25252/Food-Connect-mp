import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const testConnection = async () => {
  try {
    console.log("Testing connection...");
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("✅ Connected successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Test connection failed:", error);
    process.exit(1);
  }
};

testConnection();
