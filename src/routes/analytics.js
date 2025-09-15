import express from "express";
import { getCampaignAnalytics } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/analytics/campaigns/:id", getCampaignAnalytics);

export default router;
