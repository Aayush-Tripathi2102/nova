// routes/analyticsRoutes.js
import express from "express";
import {
  getTimeSummary,
  getMoodTrends,
} from "../controllers/analyticsController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get("/time-summary", getTimeSummary);
router.get("/mood-trends", getMoodTrends);

export default router;
