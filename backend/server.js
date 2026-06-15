import express from "express";
import http from "http";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
// import {server} from "socket.io";


  dotenv.config();

 async function startServer() {
  const app = express();
  const port = process.env.PORT || 3000;

  // Middleware
  app.use(express.json());
  app.use(cors());

  // Health Route
  app.get("/", (req, res) => {
    res.json({
      message: "RepoTracker API Running"
    });
  });

  // Database Connection
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(" MongoDB Connected");
  } catch (err) {
    console.error(" MongoDB Connection Failed:", err.message);
  }

  // Start Server
  app.listen(port, () => {
    console.log(` Server running on port ${port}`);
  });
}

startServer();

