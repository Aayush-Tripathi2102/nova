// routes/moodsRoutes.js
import express from "express";
import { body } from "express-validator";
import {
  getMoods,
  createMood,
  getLatestMood,
} from "../controllers/moodsController.js";
import { protect } from "../middlewares/authMiddleware.js";
import validateRequest from "../middlewares/validateRequest.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get("/", getMoods);

router.get("/latest", getLatestMood);

router.post(
  "/",
  [
    body("mood")
      .isInt({ min: 1, max: 5 })
      .withMessage("Mood must be between 1 and 5"),
    body("energy")
      .isInt({ min: 1, max: 5 })
      .withMessage("Energy must be between 1 and 5"),
  ],
  validateRequest,
  createMood
);

export default router;
