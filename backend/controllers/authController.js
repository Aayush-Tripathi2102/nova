// controllers/authController.js
import User from "../models/User.js";
import BlacklistedToken from "../models/BlacklistedToken.js";
import generateToken from "../utils/generateToken.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const { email, password, name } = req.body;
    // basic check (express-validator will run earlier)
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = new User({ email, password, name });
    await user.save();

    const token = generateToken({ id: user._id, email: user.email });

    res.status(201).json({
      user: { id: user._id.toString(), email: user.email, name: user.name },
      token,
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = generateToken({ id: user._id, email: user.email });
    res.json({
      user: { id: user._id.toString(), email: user.email, name: user.name },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Logout: Add token to blacklist so it becomes invalid until expiry
export const logout = async (req, res) => {
  try {
    // token should be in Authorization header (handled by authMiddleware)
    const token =
      req.token ||
      (req.headers.authorization && req.headers.authorization.split(" ")[1]);
    if (!token) return res.status(400).json({ message: "No token provided" });

    // decode to get expiry
    const decoded = jwt.decode(token);
    if (!decoded || !decoded.exp) {
      // if can't decode, still blacklist for short time (e.g., now + 1 hour)
      const expiresAt = new Date(Date.now() + 3600 * 1000);
      await BlacklistedToken.create({ token, expiresAt });
      return res.json({ message: "Logged out" });
    }

    const expiresAt = new Date(decoded.exp * 1000);
    await BlacklistedToken.create({ token, expiresAt });
    res.json({ message: "Logged out" });
  } catch (err) {
    if (err.code === 11000) {
      // already blacklisted
      return res.json({ message: "Logged out" });
    }
    console.error("Logout error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
