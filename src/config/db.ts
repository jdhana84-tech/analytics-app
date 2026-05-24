import mongoose from 'mongoose';

const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI;

  if (!MONGO_URI) {
    console.error("\x1b[31m%s\x1b[0m", "MONGODB_URI is not defined in environment variables.");
    process.exit(1);
  }

  // Mask sensitive info for logging
  const maskedUri = MONGO_URI.replace(/\/\/([^:]+):(.*)@/, "// $1 : **** @");
  console.log(`Connecting to MongoDB...`);
  console.log(`Target: ${maskedUri}`);

  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log("\x1b[32m%s\x1b[0m", "MongoDB Connected Successfully");
    console.log("\x1b[34m%s\x1b[0m", `Database Host: ${conn.connection.host}`);
    
    // Log database name
    console.log(`Connected to database: ${conn.connection.name}`);
  } catch (error: any) {
    console.error("\x1b[31m%s\x1b[0m", "CRITICAL: MongoDB Connection Failed!");
    console.error("\x1b[31m%s\x1b[0m", `Error Message: ${error.message}`);
    
    if (error.message.includes('Invalid URL')) {
      console.warn("\x1b[33m%s\x1b[0m", "HINT: The MongoDB URI might have special characters in the password (like '@'). Ensure they are URL encoded (e.g., '@' as '%40').");
    }
    
    process.exit(1);
  }
};

export default connectDB;
