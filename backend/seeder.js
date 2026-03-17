const mongoose = require("mongoose");
const path = require("path");
const dotenv = require("dotenv");
const UserModel = require("./model/UserModel");

// Load .env from project root (same as app.js)
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const dummyUsers = [
  {
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav",
  },
  {
    name: "Priya Patel",
    email: "priya@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
  },
  {
    name: "Rohan Verma",
    email: "rohan@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
  },
  {
    name: "Ananya Gupta",
    email: "ananya@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",
  },
  {
    name: "Vikram Singh",
    email: "vikram@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
  },
  {
    name: "Kavya Iyer",
    email: "kavya@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya",
  },
  {
    name: "Arjun Reddy",
    email: "arjun@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
  },
  {
    name: "Ishita Deshmukh",
    email: "ishita@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ishita",
  },
  {
    name: "Devesh Mehra",
    email: "devesh@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Devesh",
  },
  {
    name: "Neha Agarwal",
    email: "neha@gmail.com",
    password: "1234",
    pic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neha",
  },
];

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.DB_LINK);
    console.log("DB Connected for seeding...");

    // Delete existing users (optional — remove this line if you want to keep existing users)
    await UserModel.deleteMany();
    console.log("Cleared existing users.");

    // Insert dummy users (passwords will be auto-hashed by the pre-save hook)
    const createdUsers = await UserModel.create(dummyUsers);
    console.log(`✅ ${createdUsers.length} dummy users seeded successfully!\n`);

    createdUsers.forEach((u) => {
      console.log(`  👤 ${u.name} — ${u.email}`);
    });

    console.log("\n📌 All passwords are: 1234");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
};

seedUsers();
