import express from "express";
import Message from "../models/Message.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET last 50 messages
router.get("/", protect, async (req, res) => {
  try {
    const messages = await Message.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    res.json(messages.reverse());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a message
router.post("/", protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) return res.status(400).json({ message: "Empty message" });

    const msg = await Message.create({
      user: req.user._id,
      name: req.user.name,
      text: text.trim(),
    });

    res.json(msg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;