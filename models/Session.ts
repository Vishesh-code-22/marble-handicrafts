import { InferSchemaType, model, Model, models, Schema } from "mongoose";

const SessionSchema = new Schema(
    {
        sessionId: { type: String, required: true, unique: true },
        adminId: {
            type: Schema.Types.ObjectId,
            ref: "Admin",
            required: true,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
    },
    { timestamps: true },
);

SessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type SessionType = InferSchemaType<typeof SessionSchema>;

export default (models.Session as Model<SessionType>) ||
    model<SessionType>("Session", SessionSchema);
