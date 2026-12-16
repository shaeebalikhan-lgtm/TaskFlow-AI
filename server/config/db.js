
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not defined");
        }
        if (mongoose.connection.readyState === 1) {
            console.log("MongoDB is already connected");
            return;
        }

        const connection = await mongoose.connect(
            process.env.MONGODB_URI,
            {
                dbName: "taskflow_ai",
            }
        );

        console.log(
            `MongoDB connected: ${connection.connection.host}`
        );
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;
