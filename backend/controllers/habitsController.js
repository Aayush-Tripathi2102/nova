// controllers/habitsController.js
import Habit from "../models/Habit.js";
import {
  transformDocuments,
  transformDocument,
} from "../utils/transformDocument.js";

export const getHabits = async (req, res) => {
  try {
    const { category } = req.query;
    const query = { user: req.user._id };

    if (category && category !== "all") {
      query.category = category;
    }

    const habits = await Habit.find(query).sort({ createdAt: -1 });
    res.json(transformDocuments(habits));
  } catch (err) {
    console.error("Get habits error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createHabit = async (req, res) => {
  try {
    const { name, category } = req.body;

    const habit = new Habit({
      user: req.user._id,
      name,
      category: category || "all",
      streak: 0,
      completed: false,
    });

    await habit.save();
    res.status(201).json(transformDocument(habit));
  } catch (err) {
    console.error("Create habit error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const toggleHabit = async (req, res) => {
  try {
    const { id } = req.params;
    const habit = await Habit.findOne({ _id: id, user: req.user._id });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let lastCompletedDate = null;
    if (habit.lastCompleted) {
      lastCompletedDate = new Date(habit.lastCompleted);
      lastCompletedDate.setHours(0, 0, 0, 0);
    }

    if (
      habit.completed &&
      lastCompletedDate &&
      lastCompletedDate.getTime() === today.getTime()
    ) {
      // Uncomplete today's habit
      habit.completed = false;
      // Don't decrease streak if we're uncompleting today
    } else if (
      !habit.completed ||
      !lastCompletedDate ||
      lastCompletedDate.getTime() < today.getTime()
    ) {
      // Complete the habit
      habit.completed = true;

      if (lastCompletedDate) {
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (lastCompletedDate.getTime() === yesterday.getTime()) {
          // Continuing streak
          habit.streak += 1;
        } else if (lastCompletedDate.getTime() < yesterday.getTime()) {
          // Streak broken, start over
          habit.streak = 1;
        }
        // If lastCompleted was today, don't change streak
      } else {
        // First time completing
        habit.streak = 1;
      }

      habit.lastCompleted = now;
    }

    await habit.save();
    res.json(transformDocument(habit));
  } catch (err) {
    console.error("Toggle habit error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    const { id } = req.params;

    const habit = await Habit.findOneAndDelete({ _id: id, user: req.user._id });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.json({ message: "Habit deleted" });
  } catch (err) {
    console.error("Delete habit error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
