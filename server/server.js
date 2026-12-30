import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'
import taskRoutes from './routes/taskRoutes.js'
import aiRoutes from './routes/aiRoutes.js';
import helmet from 'helmet';
import { authLimiter, generalLimiter } from './services/rateLimit.js';


const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));

app.use(cookieParser());
app.use(express.json({ limit: "10kb" }))
app.use(helmet());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to TaskFlow AI API",
    });
});

// Authentication routes
app.use("/api/auth",authLimiter, authRoutes);
// Task Routes
app.use("/api/tasks",generalLimiter, taskRoutes);

// AI Services Routes
app.use('/api/ai',authLimiter,aiRoutes);


// Not found handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found.",
    });
});


// Central error handler
app.use((err, req, res, next) => {
    console.error(err);
    if (err.name === "ZodError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    };
    res.status(err.status || 500).json({
        success: false,
        message: err.status ? err.message : "Internal server error.",
    });
});


const startServer = async () => {
    if (!process.env.JWT_SECRET) {
        throw new Error("Please configure a secure JWT_SECRET in .env");
    }

    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing.");
    }

    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
});