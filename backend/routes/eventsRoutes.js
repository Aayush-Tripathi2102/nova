// routes/eventsRoutes.js
import express from "express";
import { body } from "express-validator";
import {
  getEvents,
  createEvent,
  deleteEvent,
} from "../controllers/eventsController.js";
import { protect } from "../middlewares/authMiddleware.js";
import validateRequest from "../middlewares/validateRequest.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get("/", getEvents);

router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("category")
      .isIn(["study", "self-care", "hobbies", "work"])
      .withMessage("Invalid category"),
    body("date").notEmpty().withMessage("Date is required"),
    body("startTime").notEmpty().withMessage("Start time is required"),
    body("endTime").notEmpty().withMessage("End time is required"),
  ],
  validateRequest,
  createEvent
);

router.delete("/:id", deleteEvent);

export default router;
