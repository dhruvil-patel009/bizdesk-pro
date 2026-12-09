import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);

// Middleware
app.use(helmet());
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

// Welcome API
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to BizDesk Pro API",
        version: "0.1.0"
    });
});

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "healthy",
        service: "BizDesk Pro API",
        timestamp: new Date().toISOString()
    });
});

// Start Server
app.listen(PORT, "127.0.0.1", () => {
    console.log(
        `BizDesk Pro API running on http://localhost:${PORT}`
    );
});