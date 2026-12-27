import { CATEGORIES } from "@/lib/constants/categories";
import { InferSchemaType, Model, model, models, Schema } from "mongoose";

export { CATEGORIES, type CategoryType } from "@/lib/constants/categories";

const ProductSchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        sizes: { type: [String], default: [] },
        material: { type: String, trim: true },
        photos: { type: [String], default: [] },
        description: { type: String, trim: true, maxlength: 2000 },
        category: {
            type: String,
            enum: CATEGORIES,
            default: "custom-marble-sculptures",
            index: true,
        },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true },
);

export type ProductType = InferSchemaType<typeof ProductSchema>;

export default (models.Product as Model<ProductType>) ||
    model<ProductType>("Product", ProductSchema);
