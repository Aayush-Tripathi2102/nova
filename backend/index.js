// server.js
import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import config from "./config/index.js";
import authRoutes from "./routes/authRoutes.js";
import tasksRoutes from "./routes/tasksRoutes.js";
import moodsRoutes from "./routes/moodsRoutes.js";
import habitsRoutes from "./routes/habitsRoutes.js";
import eventsRoutes from "./routes/eventsRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import { protect } from "./middlewares/authMiddleware.js";
import { transformDocument } from "./utils/transformDocument.js";

const app = express();

// Connect MongoDB
connectDB(config.mongoURI);

// Middleware
app.use(helmet());
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", tasksRoutes);
app.use("/api/moods", moodsRoutes);
app.use("/api/habits", habitsRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/analytics", analyticsRoutes);

// Protected test route
app.get("/api/profile", protect, (req, res) => {
  const user = transformDocument(req.user);
  res.json({
    user: {
      id: req.user._id.toString(),
      email: req.user.email,
      name: req.user.name,
    },
  });
});

app.get("/", (req, res) => res.send("Nova API running..."));

app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ message: "Server error" });
});

app.listen(config.port, () =>
  console.log(`🚀 Server running on port ${config.port}`)
);
