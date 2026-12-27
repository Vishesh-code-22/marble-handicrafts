import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";
import mongoose from "mongoose";

const dummyEnquiries = [
    {
        productName: "Lord Shiva & Ganesha Marble Temple Murtis",
        productSlug: "lord-shiva-ganesha-marble-murtis",
        category: "hindu-gods",
        customerName: "Tony Stark",
        customerPhone: "8523697412",
        size: "18 in",
        onWhatsapp: true,
    },
    {
        productName: "Serene Meditating Marble Buddha",
        productSlug: "serene-meditating-marble-buddha",
        category: "buddha-statues",
        customerName: "Priya Sharma",
        customerPhone: "9876543210",
        size: "36 in",
        onWhatsapp: false,
    },
    {
        productName: "Sunlit Garden Stone Buddha",
        productSlug: "sunlit-garden-stone-buddha",
        category: "buddha-statues",
        customerName: "Rahul Mehta",
        customerPhone: "9123456780",
        size: "48 in",
        onWhatsapp: true,
    },
    {
        productName: "Padmasana White Marble Tirthankara Idol",
        productSlug: "padmasana-white-marble-tirthankara-idol",
        category: "jain-tirthankaras",
        customerName: "Anita Jain",
        customerPhone: "9988776655",
        size: "30 in",
        onWhatsapp: false,
    },
    {
        productName: "Heritage Carved Stone Lion Guardian",
        productSlug: "heritage-carved-stone-lion-guardian",
        category: "animal-sculptures",
        customerName: "Vikram Singh",
        customerPhone: "9000012345",
        size: "36 in",
        onWhatsapp: true,
    },
    {
        productName: "Ceremonial Carved Elephant Sculpture",
        productSlug: "ceremonial-carved-elephant-sculpture",
        category: "animal-sculptures",
        customerName: "Neha Kapoor",
        customerPhone: "9811122233",
        size: "24 in",
        onWhatsapp: false,
    },
    {
        productName: "Ornate Tiered Marble Garden Fountain",
        productSlug: "ornate-tiered-marble-garden-fountain",
        category: "home-garden-decor",
        customerName: "Arjun Verma",
        customerPhone: "9898989898",
        size: "96 in",
        onWhatsapp: true,
    },
    {
        productName: "Calacatta Gold Round Marble Coffee Table",
        productSlug: "calacatta-gold-round-marble-coffee-table",
        category: "home-garden-decor",
        customerName: "Meera Iyer",
        customerPhone: "9777788888",
        size: "42 in diameter",
        onWhatsapp: false,
    },
    {
        productName: "Classical Winged Angel Marble Statue",
        productSlug: "classical-winged-angel-marble-statue",
        category: "custom-marble-sculptures",
        customerName: "David Fernandez",
        customerPhone: "9666655555",
        size: "48 in",
        onWhatsapp: true,
    },
    {
        productName: "Mythological Marble Bas-Relief Panel",
        productSlug: "mythological-marble-bas-relief-panel",
        category: "custom-marble-sculptures",
        customerName: "Riya Malhotra",
        customerPhone: "9555544444",
        size: "48 x 32 in",
        onWhatsapp: false,
    },
    {
        productName: "Serene Meditating Marble Buddha",
        productSlug: "serene-meditating-marble-buddha",
        category: "buddha-statues",
        customerName: "Karan Gupta",
        customerPhone: "9444433333",
        size: "24 in",
        onWhatsapp: false,
    },
    {
        productName: "Lord Shiva & Ganesha Marble Temple Murtis",
        productSlug: "lord-shiva-ganesha-marble-murtis",
        category: "hindu-gods",
        customerName: "Pooja Nair",
        customerPhone: "9333322222",
        size: "24 in",
        onWhatsapp: true,
    },
    {
        productName: "Ceremonial Carved Elephant Sculpture",
        productSlug: "ceremonial-carved-elephant-sculpture",
        category: "animal-sculptures",
        customerName: "Sanjay Rao",
        customerPhone: "9222211111",
        size: "36 in",
        onWhatsapp: true,
    },
    {
        productName: "Ornate Tiered Marble Garden Fountain",
        productSlug: "ornate-tiered-marble-garden-fountain",
        category: "home-garden-decor",
        customerName: "Fatima Khan",
        customerPhone: "9111100000",
        size: "120 in",
        onWhatsapp: false,
    },
    {
        productName: "Padmasana White Marble Tirthankara Idol",
        productSlug: "padmasana-white-marble-tirthankara-idol",
        category: "jain-tirthankaras",
        customerName: "Deepak Shah",
        customerPhone: "9000099999",
        size: "42 in",
        onWhatsapp: true,
    },
    {
        productName: "Heritage Carved Stone Lion Guardian",
        productSlug: "heritage-carved-stone-lion-guardian",
        category: "animal-sculptures",
        customerName: "Sneha Reddy",
        customerPhone: "8999988888",
        size: "48 in",
        onWhatsapp: false,
    },
    {
        productName: "Sunlit Garden Stone Buddha",
        productSlug: "sunlit-garden-stone-buddha",
        category: "buddha-statues",
        customerName: "Aditya Bose",
        customerPhone: "8888877777",
        size: "72 in",
        onWhatsapp: true,
    },
    {
        productName: "Calacatta Gold Round Marble Coffee Table",
        productSlug: "calacatta-gold-round-marble-coffee-table",
        category: "home-garden-decor",
        customerName: "Simran Gill",
        customerPhone: "8777766666",
        size: "36 in diameter",
        onWhatsapp: false,
    },
    {
        productName: "Mythological Marble Bas-Relief Panel",
        productSlug: "mythological-marble-bas-relief-panel",
        category: "custom-marble-sculptures",
        customerName: "Mohit Agarwal",
        customerPhone: "8666655555",
        size: "60 x 40 in",
        onWhatsapp: true,
    },
    {
        productName: "Classical Winged Angel Marble Statue",
        productSlug: "classical-winged-angel-marble-statue",
        category: "custom-marble-sculptures",
        customerName: "Lakshmi Pillai",
        customerPhone: "8555544444",
        size: "60 in",
        onWhatsapp: false,
    },
];

async function seed() {
    await connectDB();
    await Enquiry.deleteMany({});
    const created = await Enquiry.insertMany(dummyEnquiries);
    console.log(`Seeded ${created.length} enquiries`);
    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
