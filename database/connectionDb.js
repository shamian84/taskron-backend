import mongoose from "mongoose";

export const mongoDb = async () => {
  try {
    const conn = await mongoose.connect("mongodb://localhost:27017/taskron", {
      autoIndex: false,
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
