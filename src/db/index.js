import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log("Database Successfully Connected i2", connectionInstance.connection.host)
  } catch (error) {
    console.log(`DB error is ${error}`);
    process.exit(1)
  }
};

export default connectDB
