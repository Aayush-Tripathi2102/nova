// routes/habitsRoutes.js
import express from "express";
import { body } from "express-validator";
import {
  getHabits,
  createHabit,
  toggleHabit,
  deleteHabit,
} from "../controllers/habitsController.js";
import { protect } from "../middlewares/authMiddleware.js";
import validateRequest from "../middlewares/validateRequest.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get("/", getHabits);

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("category")
      .optional()
      .isIn(["study", "self-care", "hobbies", "all"])
      .withMessage("Invalid category"),
  ],
  validateRequest,
  createHabit
);

router.put("/:id/toggle", toggleHabit);

router.delete("/:id", deleteHabit);

export default router;
