import express from "express";
import { createCampaign, listCampaigns, getCampaignById, previewCampaign} from "../controllers/campaignController.js";

const router = express.Router();

router.post("/campaigns", createCampaign);
router.get("/getCampaigns", listCampaigns);
router.get("/campaigns/:id", getCampaignById);
router.post("/campaigns/preview", previewCampaign);

export default router;