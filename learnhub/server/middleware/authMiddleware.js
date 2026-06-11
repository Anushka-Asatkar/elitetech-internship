import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith("Bearer")) {
    try {
      token = token.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");

      next();
    }  catch (err) {
  // Only JWT errors should be 401; DB errors should be 500
  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
  return res.status(500).json({ message: "Server error during auth" });
}
  } else {
    return res.status(401).json({ message: "No token" });
  }
};