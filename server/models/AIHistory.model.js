import mongoose from "mongoose";

const aiHistorySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        feature: {
            type: String,
            enum: ["description", "breakdown", "suggestions"],
            required: true,
        },

        input: {
            type: String,
            required: true,
        },

        result: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },

        provider: {
            type: String,
            enum: ["openai", "mock"],
            required: true,
        },
    },
    { timestamps: true }
);

aiHistorySchema.index({ user: 1, createdAt: -1 })

const AIHistory = mongoose.models.AIHistory || mongoose.model("AIHistory", aiHistorySchema);

export default AIHistory;

// Mixed means Mongoose can store different JavaScript object structures.
// That's useful because descriptions, subtasks and suggestions have different result formats.