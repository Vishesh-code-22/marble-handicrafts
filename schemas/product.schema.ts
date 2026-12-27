import { CATEGORIES } from "@/models/Product";
import * as z from "zod";

const Product = z.object({
    name: z.string().trim().min(1, "Name is required"),
    slug: z
        .string()
        .trim()
        .lowercase()
        .min(1, "Slug is required")
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Slug must be URL-safe (lowercase letters, numbers, and hyphens)",
        ),
    sizes: z.array(z.string()).default([]),
    material: z.string().trim().optional(),
    photos: z.array(z.string()).default([]),
    description: z.string().trim().max(2000),
    category: z.enum(CATEGORIES).default("custom-marble-sculptures"),
    isActive: z.boolean().default(true),
});

export function validateProduct(product: unknown) {
    return Product.safeParse(product);
}
