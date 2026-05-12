require("dotenv").config();
const mongoose = require("mongoose");

async function testConnection() {
  try {
    console.log("🔄 Connecting to MongoDB...");
    console.log("URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000 // fast fail
    });

    console.log("✅ SUCCESS: MongoDB Connected!");
    process.exit(0);

  } catch (error) {
    console.log("❌ FAILED:");
    console.log(error.message);
    process.exit(1);
  }
}

testConnection();