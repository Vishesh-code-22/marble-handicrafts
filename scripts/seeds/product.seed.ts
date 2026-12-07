import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import mongoose from "mongoose";

const dummyProducts = [
    {
        name: "Lord Shiva & Ganesha Marble Temple Murtis",
        slug: "lord-shiva-ganesha-marble-murtis",
        sizes: ["18 in", "24 in", "36 in", "48 in"],
        material: "Makrana White Marble",
        photos: [
            "https://plus.unsplash.com/premium_photo-1676804546636-b3896c0ea065?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Hand-carved white marble idols of Lord Shiva and Lord Ganesha with traditional polychrome accents and lotus pedestals, crafted for home mandirs and temple sanctums.",
        category: "hindu-gods",
        isActive: true,
    },
    {
        name: "Serene Meditating Marble Buddha",
        slug: "serene-meditating-marble-buddha",
        sizes: ["24 in", "36 in", "48 in", "60 in"],
        material: "Veined White Burmese Marble",
        photos: [
            "https://images.unsplash.com/photo-1642980521605-c0345f305815?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Hand-polished seated Buddha statue in dhyana mudra, featuring subtle natural grey veining and a tranquil finish for meditation spaces and courtyards.",
        category: "buddha-statues",
        isActive: true,
    },
    {
        name: "Sunlit Garden Stone Buddha",
        slug: "sunlit-garden-stone-buddha",
        sizes: ["36 in", "48 in", "72 in"],
        material: "Honed Sandstone & Marble Composite",
        photos: [
            "https://images.unsplash.com/photo-1793008104887-afcd670a2e47?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Outdoor seated Buddha sculpture designed for landscaped mounds, zen gardens, and resort grounds with weather-resistant natural stone finish.",
        category: "buddha-statues",
        isActive: true,
    },
    {
        name: "Padmasana White Marble Tirthankara Idol",
        slug: "padmasana-white-marble-tirthankara-idol",
        sizes: ["21 in", "30 in", "42 in", "54 in"],
        material: "Makrana Pure White Marble",
        photos: [
            "https://images.unsplash.com/photo-1747487501309-3732ef0a4932?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Intricately sculpted Jain Tirthankara murti in padmasana posture framed by a traditional carved parikar arch and elephant motifs, finished in high-gloss white marble.",
        category: "jain-tirthankaras",
        isActive: true,
    },
    {
        name: "Heritage Carved Stone Lion Guardian",
        slug: "heritage-carved-stone-lion-guardian",
        sizes: ["24 in", "36 in", "48 in"],
        material: "Weathered Limestone",
        photos: [
            "https://images.unsplash.com/photo-1767055114945-029959a7a197?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Traditional guardian lion sculpture carved for estate gates, driveways, and garden pedestals, built to withstand year-round outdoor weather.",
        category: "animal-sculptures",
        isActive: true,
    },
    {
        name: "Ceremonial Carved Elephant Sculpture",
        slug: "ceremonial-carved-elephant-sculpture",
        sizes: ["18 in", "24 in", "36 in"],
        material: "Hand-Chiseled Grey Marble",
        photos: [
            "https://images.unsplash.com/photo-1758682930658-abf9ae70409b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Regal elephant statue adorned with carved ceremonial drapery and tassels, suited for grand entryways, hotel lobbies, and courtyard plinths.",
        category: "animal-sculptures",
        isActive: true,
    },
    {
        name: "Ornate Tiered Marble Garden Fountain",
        slug: "ornate-tiered-marble-garden-fountain",
        sizes: ["72 in", "96 in", "120 in"],
        material: "Makrana White Marble",
        photos: [
            "https://images.unsplash.com/photo-1763034865127-35bc8734aa41?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        ],
        description:
            "Multi-tiered outdoor water fountain carved from solid white marble with sculpted basin reliefs and swan accents, engineered for continuous recirculating flow.",
        category: "home-garden-decor",
        isActive: true,
    },
    {
        name: "Calacatta Gold Round Marble Coffee Table",
        slug: "calacatta-gold-round-marble-coffee-table",
        sizes: ["36 in diameter", "42 in diameter", "48 in diameter"],
        material: "Calacatta Gold Marble",
        photos: [
            "https://images.unsplash.com/photo-1784653547334-cde9fdbbed08?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Monolithic drum-style coffee table crafted from Calacatta Gold marble with dramatic warm-gold veining and a sealed satin surface.",
        category: "home-garden-decor",
        isActive: false,
    },
    {
        name: "Classical Winged Angel Marble Statue",
        slug: "classical-winged-angel-marble-statue",
        sizes: ["36 in", "48 in", "60 in"],
        material: "Carrara White Marble",
        photos: [
            "https://images.unsplash.com/photo-1755581438851-22447672efaf?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Custom-commissioned winged angel sculpture holding a sculpted torch, featuring flowing drapery and fine feather detailing for estates and memorial gardens.",
        category: "custom-marble-sculptures",
        isActive: true,
    },
    {
        name: "Mythological Marble Bas-Relief Panel",
        slug: "mythological-marble-bas-relief-panel",
        sizes: ["36 x 24 in", "48 x 32 in", "60 x 40 in"],
        material: "Polished Thassos White Marble",
        photos: [
            "https://images.unsplash.com/photo-1719415929712-d7ac2ad2ddae?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        ],
        description:
            "Bespoke wall-mounted bas-relief frieze depicting classical figures in motion, carved to order for architectural feature walls and fireplace surrounds.",
        category: "custom-marble-sculptures",
        isActive: true,
    },
];

async function seed() {
    await connectDB();
    await Product.deleteMany({});
    const created = await Product.insertMany(dummyProducts);
    console.log(`Seeded ${created.length} products`);
    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
