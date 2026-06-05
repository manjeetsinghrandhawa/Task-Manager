const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("../User/user.model");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    const adminExists = await User.findOne({
      role: "Admin",
    });

    if (adminExists) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    const admin = await User.create({
      firstName: "Admin",
      lastName: "User",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "Admin",
    });

    console.log(
      "Admin created successfully:",
      admin.email
    );

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

createAdmin();