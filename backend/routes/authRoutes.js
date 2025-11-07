// routes/authRoutes.js
import express from "express";
import { body } from "express-validator";
import { signup, login, logout } from "../controllers/authController.js";
import validateRequest from "../middlewares/validateRequest.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

/**
 * POST /api/auth/signup
 * body: { email, password, name? }
 */
router.post(
  "/signup",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters")
  ],
  validateRequest,
  signup
);

/**
 * POST /api/auth/login
 * body: { email, password }
 */
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").exists().withMessage("Password required")
  ],
  validateRequest,
  login
);

/**
 * POST /api/auth/logout
 * header Authorization: Bearer <token>
 */
router.post("/logout", protect, logout);

export default router;