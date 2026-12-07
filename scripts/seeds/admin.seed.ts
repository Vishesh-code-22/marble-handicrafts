import connectDB from "@/lib/mongodb";
import Admin from "@/models/Admin";
import argon2 from "argon2";
import mongoose from "mongoose";

async function seed() {
    await connectDB();
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
        throw new Error("Env variables not loading");
    }
    const hashedPassword = await argon2.hash(process.env.ADMIN_PASSWORD);
    const admin = await Admin.find({});
    const normalizedEmail = process.env.ADMIN_EMAIL.trim().toLowerCase();
    if (admin.length === 0) {
        await Admin.insertOne({
            name: "Admin",
            email: normalizedEmail,
            password: hashedPassword,
        });
    }

    console.log("Seeded Admin");

    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
