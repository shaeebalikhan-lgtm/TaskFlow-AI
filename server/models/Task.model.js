import mongoose from "mongoose";


const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Task title is required'],
        maxlength: 120,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
        default: "",
        maxlength: 2000,
    },
    priority: {                //how important the task is.
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium",
    },
    status: {
        type: String,
        enum: ["pending", "in-progress", "completed"],
        default: "pending",
    },
    category: {
        type: String,
        trim: true,
        default: "General",
        maxlength: 50,
    },
    dueDate: {           //the task deadline
        type: Date,
        default: null
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        index:true,
    },
}, { timestamps: true }
);

taskSchema.index({user:1,createdAt: -1 })

// user: 1 — Index by owner ID (ascending) for fast filtering.
// createdAt: -1 — Sort tasks newest-to-oldest inside each user's records.

export const Task = mongoose.models.Task || mongoose.model("Task",taskSchema) ;