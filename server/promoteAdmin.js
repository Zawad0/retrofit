require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const email = process.argv[2]?.trim().toLowerCase();

async function promoteAdmin() {
  if (!email) {
    console.error("Usage: npm run promote-admin -- user@example.com");
    process.exitCode = 1;
    return;
  }
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is required");
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const user = await User.findOneAndUpdate({ email }, { role: "admin" }, { new: true }).select("name email role");
    if (!user) {
      console.error(`No account found for ${email}`);
      process.exitCode = 1;
      return;
    }
    console.log(`Promoted ${user.email} to admin`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

promoteAdmin();
