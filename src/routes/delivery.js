// src/routes/delivery.js
import express from "express";
import { receiveDeliveryReceipt } from "../controllers/deliveryController.js";

const router = express.Router();

router.post("/delivery-receipts", receiveDeliveryReceipt);
export default router;
