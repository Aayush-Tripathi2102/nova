// controllers/analyticsController.js
import Task from "../models/Task.js";
import Event from "../models/Event.js";
import Mood from "../models/Mood.js";

export const getTimeSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const matchQuery = { user: req.user._id };

    if (startDate && endDate) {
      matchQuery.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    // Aggregate tasks by category
    const taskAggregation = await Task.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: "$category",
          taskCount: { $sum: 1 },
          totalMinutes: { $sum: 60 }, // Assume 60 minutes per task
        },
      },
    ]);

    // Get events and calculate time manually
    const events = await Event.find(matchQuery);
    const eventMap = {};

    events.forEach((event) => {
      // Parse time strings (format: "HH:MM")
      const [startHour, startMin] = event.startTime.split(":").map(Number);
      const [endHour, endMin] = event.endTime.split(":").map(Number);

      const startMinutes = startHour * 60 + startMin;
      const endMinutes = endHour * 60 + endMin;
      const duration = endMinutes - startMinutes;

      if (!eventMap[event.category]) {
        eventMap[event.category] = { taskCount: 0, totalMinutes: 0 };
      }
      eventMap[event.category].taskCount += 1;
      eventMap[event.category].totalMinutes += Math.max(0, duration);
    });

    // Combine and format results
    const categoryMap = {};

    taskAggregation.forEach((item) => {
      if (!categoryMap[item._id]) {
        categoryMap[item._id] = {
          category: item._id,
          totalMinutes: 0,
          taskCount: 0,
        };
      }
      categoryMap[item._id].totalMinutes += item.totalMinutes;
      categoryMap[item._id].taskCount += item.taskCount;
    });

    Object.entries(eventMap).forEach(([category, data]) => {
      if (!categoryMap[category]) {
        categoryMap[category] = { category, totalMinutes: 0, taskCount: 0 };
      }
      categoryMap[category].totalMinutes += data.totalMinutes;
      categoryMap[category].taskCount += data.taskCount;
    });

    const result = Object.values(categoryMap);
    res.json(result);
  } catch (err) {
    console.error("Get time summary error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMoodTrends = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const moods = await Mood.find({
      user: req.user._id,
      date: { $gte: startDate },
    }).sort({ date: 1 });

    // Group by date
    const trends = {};
    moods.forEach((mood) => {
      const dateKey = mood.date.toISOString().split("T")[0];
      if (!trends[dateKey]) {
        trends[dateKey] = { date: dateKey, moods: [], energies: [] };
      }
      trends[dateKey].moods.push(mood.mood);
      trends[dateKey].energies.push(mood.energy);
    });

    // Calculate averages
    const result = Object.values(trends).map((item) => ({
      date: item.date,
      avgMood: item.moods.reduce((a, b) => a + b, 0) / item.moods.length,
      avgEnergy:
        item.energies.reduce((a, b) => a + b, 0) / item.energies.length,
      count: item.moods.length,
    }));

    res.json(result);
  } catch (err) {
    console.error("Get mood trends error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
