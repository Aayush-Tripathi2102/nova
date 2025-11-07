// models/Mood.js
import mongoose from "mongoose";

const moodSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  mood: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  energy: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  notes: {
    type: String,
    default: "",
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for efficient queries
moodSchema.index({ user: 1, date: -1 });
moodSchema.index({ user: 1, createdAt: -1 });

const Mood = mongoose.model("Mood", moodSchema);
export default Mood;
