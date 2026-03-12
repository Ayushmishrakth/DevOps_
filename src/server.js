const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8090;

/* MongoDB connection */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

/* Redis connection */

const redisClient = redis.createClient({
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`,
});

redisClient
  .connect()
  .then(() => console.log("Redis connected"))
  .catch(console.error);

/* Routes */

app.get("/", (req, res) => {
  res.send("Node.js DevOps Docker App Running 🚀");
});

app.get("/health", async (req, res) => {
  try {
    const redisStatus = await redisClient.ping();
    const mongoStatus = mongoose.connection.readyState === 1;

    res.json({
      status: "OK",
      mongodb: mongoStatus ? "connected" : "disconnected",
      redis: redisStatus === "PONG" ? "connected" : "disconnected",
    });
  } catch (error) {
    res.status(500).json({ status: "ERROR", error: error.message });
  }
});

/* Start server */

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});