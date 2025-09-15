import express from "express";
import { Kafka } from "kafkajs";
const app = express();
import { router } from "./routes/index.js";
import authRouter from "./routes/auth.route.js";
import dotenv from "dotenv";
import db from "../config/database.config.js";
import userRoute from "./routes/user.route.js";
import tempRoute from "./routes/temp.route.js";

dotenv.config();

app.use(express.json());

const kafka = new Kafka({ clientId: "api-service", brokers: ["kafka:9092"] });
const producer = kafka.producer();
await producer.connect();

const baseRoute = process.env.BASE_ROUTE || "/api/v1";

// Routes
app.use("/", router);
app.use(`${baseRoute}/auth`, authRouter);
app.use(`${baseRoute}/user`, userRoute);
app.use(`${baseRoute}/temp`, tempRoute);

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something broke!" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
