// controllers/moodsController.js
import Mood from "../models/Mood.js";
import {
  transformDocuments,
  transformDocument,
} from "../utils/transformDocument.js";

export const getMoods = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = { user: req.user._id };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const moods = await Mood.find(query).sort({ date: -1 });
    res.json(transformDocuments(moods));
  } catch (err) {
    console.error("Get moods error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createMood = async (req, res) => {
  try {
    const { mood, energy, notes, date } = req.body;

    const moodEntry = new Mood({
      user: req.user._id,
      mood,
      energy,
      notes: notes || "",
      date: date ? new Date(date) : new Date(),
    });

    await moodEntry.save();
    res.status(201).json(transformDocument(moodEntry));
  } catch (err) {
    console.error("Create mood error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getLatestMood = async (req, res) => {
  try {
    const mood = await Mood.findOne({ user: req.user._id }).sort({
      date: -1,
      createdAt: -1,
    });

    res.json(transformDocument(mood));
  } catch (err) {
    console.error("Get latest mood error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
