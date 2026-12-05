import { InferSchemaType, Model, model, models, Schema } from "mongoose";

const EnquirySchema = new Schema(
    {
        productName: { type: String, required: true, trim: true },
        productSlug: { type: String, required: true, trim: true },
        category: { type: String, required: true, trim: true },
        customerName: { type: String, required: true, trim: true },
        customerPhone: { type: String, required: true, trim: true },
        size: { type: String, default: null },
        onWhatsapp: { type: Boolean, default: false },
    },
    { timestamps: true },
);

export type EnquiryType = InferSchemaType<typeof EnquirySchema>;

export default (models.Enquiry as Model<EnquiryType>) ||
    model<EnquiryType>("Enquiry", EnquirySchema);
