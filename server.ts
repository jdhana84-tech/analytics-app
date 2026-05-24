import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./src/routes/authRoutes.ts";
import analyticsRoutes from "./src/routes/analyticsRoutes.ts";
import adminRoutes from "./src/routes/adminRoutes.ts";
import dataRoutes from "./src/routes/dataRoutes.ts";
import studentRoutes from "./src/routes/studentRoutes.ts";

import connectDB from "./src/config/db.ts";

// Set up Environment Variables early

const app = express();
// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/data", dataRoutes);
app.use("/api/students", studentRoutes);

app.get("/api/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  const statusMap = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting"
  };
  res.json({ 
    status: "ok", 
    database: statusMap[dbStatus as keyof typeof statusMap] || "unknown",
    connectionConfigured: !!process.env.MONGO_URI
  });
});

async function startServer() {
  try {
    // 1. Connect to Database first
    await connectDB();

    const PORT = 3000; // Force 3000 as per environment constraints

    // 2. Vite middleware for development
    if (process.env.NODE_ENV !== "production") {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } else {
      const distPath = path.join(process.cwd(), "dist");
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }

    // 3. Start Listening
    app.listen(PORT, "0.0.0.0", () => {
      console.log("\x1b[32m%s\x1b[0m", `Server running successfully on port ${PORT}`);
      console.log(`Open: http://localhost:${PORT}`);
    });
  } catch (err: any) {
    console.error("\x1b[31m%s\x1b[0m", "FATAL: Server failed to start");
    console.error(err.message);
    process.exit(1);
  }
}

startServer();
