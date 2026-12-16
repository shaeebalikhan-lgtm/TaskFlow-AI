import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

const app = express();
const PORT = process.env.PORT || 5000 ;
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true,
}));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to TaskFlow AI API",
  });
});


app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "TaskFlow AI server is running",
    database: "connected",
  });
});

const startServer = async ()=>{
    await connectDB();
    app.listen(PORT,()=>{
        console.log(`Server running on port ${PORT}`);
    })
}

startServer();