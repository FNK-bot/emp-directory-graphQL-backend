import { MongoClient, Db } from "mongodb";
import { handleError } from "../utils/errorHandler";

let db: Db;

export const connectDB = async () => {
  try {
    const client = new MongoClient(process.env.MONGO_URI || "mongodb://localhost:27017");
    await client.connect();
    db = client.db("employeeDirectory");
    console.log("✅ MongoDB Connected");
  } catch (error) {
    handleError(error, "Error connecting to MongoDB");
  }
};

export const getDB = () => {
  if (!db) throw new Error("Database not connected");
  return db;
};
