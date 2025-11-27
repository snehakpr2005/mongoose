// app.js

import blogRoutes from "./routes/blogRoutes.js";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";

dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // Parse JSON bodies

const MONGODB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT || 3000;

// Connect to MongoDB using Mongoose
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("MongoDB connected via Mongoose"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/blogs", blogRoutes);

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

