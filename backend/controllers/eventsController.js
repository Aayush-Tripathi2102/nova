// controllers/eventsController.js
import Event from "../models/Event.js";
import {
  transformDocuments,
  transformDocument,
} from "../utils/transformDocument.js";

export const getEvents = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = { user: req.user._id };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const events = await Event.find(query).sort({ date: 1, startTime: 1 });
    res.json(transformDocuments(events));
  } catch (err) {
    console.error("Get events error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createEvent = async (req, res) => {
  try {
    const { title, description, category, date, startTime, endTime } = req.body;

    const event = new Event({
      user: req.user._id,
      title,
      description: description || "",
      category,
      date: new Date(date),
      startTime,
      endTime,
    });

    await event.save();
    res.status(201).json(transformDocument(event));
  } catch (err) {
    console.error("Create event error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findOneAndDelete({ _id: id, user: req.user._id });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json({ message: "Event deleted" });
  } catch (err) {
    console.error("Delete event error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
