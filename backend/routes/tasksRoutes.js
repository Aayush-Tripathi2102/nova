// routes/tasksRoutes.js
import express from "express";
import { body } from "express-validator";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/tasksController.js";
import { protect } from "../middlewares/authMiddleware.js";
import validateRequest from "../middlewares/validateRequest.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get("/", getTasks);

router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("category")
      .isIn(["study", "self-care", "hobbies", "work"])
      .withMessage("Invalid category"),
    body("priority")
      .optional()
      .isIn(["low", "medium", "high"])
      .withMessage("Invalid priority"),
  ],
  validateRequest,
  createTask
);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

export default router;
