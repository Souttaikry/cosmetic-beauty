const mongoose = require("mongoose");
let connectionPromise;

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("Missing MONGO_URI in .env file. Copy .env.example to .env and set it.");
  }

  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!connectionPromise || mongoose.connection.readyState === 0) {
    connectionPromise = mongoose.connect(uri, { dbName: "stockdb" }).catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }

  await connectionPromise;
  console.log("MongoDB connected:", mongoose.connection.name);
  return mongoose.connection;
}

module.exports = connectDB;
