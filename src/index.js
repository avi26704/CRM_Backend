import dotenv from "dotenv";
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

import { initDB } from "./models/index.js";
import { connectProducer } from "./kafka/producer.js";
import { startConsumers } from "./kafka/consumer.js";

import ingestionRoutes from "./routes/ingestion.js";
import campaignsRoutes from "./routes/campaign.js";
import deliveryRoutes from "./routes/delivery.js";
import analyticsRoutes from "./routes/analytics.js";
import aiRoutes from "./routes/ai.js";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use("/api", ingestionRoutes);
app.use("/api", campaignsRoutes);
app.use("/api", deliveryRoutes);
app.use("/api", analyticsRoutes);
app.use("/api", aiRoutes);



async function start() {
  console.log(`MYSQL URI: ${process.env.MYSQL_URI}`)

  await initDB();
  await connectProducer();
  await startConsumers();

  app.listen(process.env.PORT, () => {
    console.log(`Server running at http://localhost:${process.env.PORT}`);
  });
}

start();
