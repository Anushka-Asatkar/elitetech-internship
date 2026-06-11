import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { register, login } from "../controllers/authController.js";
import User from "../models/User.js"; // ✅ FIX ADDED

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// ✅ FIXED ROUTE
router.post("/update-instructor", protect, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { // ✅ FIXED
      ...req.body,
      status: "pending",
    });

    res.json({ message: "Instructor request sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error" });
  }
});

export default router;