import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 🔑 Generate Token
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// ✅ Register
export const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      skills,
      experience,
      linkedin,
      portfolio,
      bio,
    } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    let status = "approved";

    if (role === "instructor") {
      status = "pending"; // 🔥 instructor needs approval
    }

    const user = new User({
      name,
      email,
      password: hashed,
      role,
      status,
      skills,
      experience,
      linkedin,
      portfolio,
      bio,
    });

    await user.save();

    // ✅ IMPORTANT: SEND TOKEN + USER
    const token = generateToken(user);

    res.json({
      message: "Registered successfully",
      token,
      user,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed" });
  }
};

// ✅ Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Wrong password" });
    }

    // 🔥 Instructor status handling
    if (user.role === "instructor") {
      if (user.status === "pending") {
        return res.status(403).json({
          message: "Waiting for admin approval",
        });
      }

      if (user.status === "rejected") {
        return res.status(403).json({
          message: "Your request was rejected",
          reason: user.rejectionReason || "No reason provided",
        });
      }
    }

    const token = generateToken(user);

    // ✅ IMPORTANT: SEND USER ALSO
    res.json({
      token,
      user,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
};