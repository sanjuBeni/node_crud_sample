import mongoose from "mongoose";
import configdata from "./config.js";

const {DATABASE_NAME, MONGODB_URL} = configdata;

const dbConnect = async () => {
  try {
    const conn = await mongoose.connect(
      `${MONGODB_URL}/${DATABASE_NAME}`
    );
    console.log(`MongoDB Connected!! DB Host: ${conn.connection.host}`);
  } catch (error) {
    console.log(`MongoDB Connection error : ${error}`);
    process.exit(1);
  }
};

export default dbConnect;