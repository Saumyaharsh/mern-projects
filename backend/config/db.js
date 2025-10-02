import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongodb is connected");
  } catch (e) {
    console.log(`Error : ${e}`);
    process.exit(1); // 1 shows failed to connect and 0 shows success
  }
};
