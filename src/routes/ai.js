import express from "express";
import { generateMessages } from "../controllers/aiController.js";

const router = express.Router();

router.post("/aiGenerator", generateMessages);

export default router;
