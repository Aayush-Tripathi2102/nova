// controllers/tasksController.js
import Task from "../models/Task.js";
import {
  transformDocuments,
  transformDocument,
} from "../utils/transformDocument.js";

export const getTasks = async (req, res) => {
  try {
    const { category } = req.query;
    const query = { user: req.user._id };

    if (category && category !== "all") {
      query.category = category;
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(transformDocuments(tasks));
  } catch (err) {
    console.error("Get tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, category, priority, dueDate } = req.body;

    const task = new Task({
      user: req.user._id,
      title,
      description: description || "",
      category,
      priority: priority || "medium",
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });

    await task.save();
    res.status(201).json(transformDocument(task));
  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Convert date strings to Date objects if present
    if (updates.dueDate) {
      updates.dueDate = new Date(updates.dueDate);
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(transformDocument(task));
  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({ _id: id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Delete task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
