import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.log("❌ Error: MONGO_URI is missing in .env file");
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // avoid long waiting
    });

    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);

  } catch (error) {
    console.error(`❌ MongoDB Connection Failed`);
    console.error(`Reason: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
