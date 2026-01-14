import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // .env file එකේ තියෙන MONGO_URI එක පාවිච්චි කරලා connect වෙනවා
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Connection එක fail වුණොත් process එක නවත්තනවා
  }
};

export default connectDB;
