require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "Admin123!";

  let admin = await User.findOne({ email });
  if (admin) {
    admin.password = password;
    admin.role = "admin";
    await admin.save();
  } else {
    admin = await User.create({ name: "Administrator", email, password, role: "admin" });
  }
  await mongoose.disconnect();
  process.exit(0);
}
run().catch((err) => { console.error("Seed failed:", err.message); process.exit(1); });