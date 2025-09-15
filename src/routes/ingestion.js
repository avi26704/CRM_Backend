import express from "express";
import { addCustomer, addOrder } from "../controllers/ingestionController.js";

const router = express.Router();
router.post("/customers", addCustomer);
router.post("/orders", addOrder);

export default router;
