import { InferSchemaType, model, Model, models, Schema } from "mongoose";

const AdminSchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true },
        password: { type: String, required: true },
    },
    { timestamps: true },
);

export type AdminType = InferSchemaType<typeof AdminSchema>;

export default (models.Admin as Model<AdminType>) ||
    model<AdminType>("Admin", AdminSchema);
