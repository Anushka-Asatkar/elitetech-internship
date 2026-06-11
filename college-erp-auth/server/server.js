const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/erp-auth");

app.use("/api/auth", require("./routes/auth"));

const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");

// ADMIN ROUTE
app.get("/api/admin", authMiddleware, roleMiddleware(["admin"]), (req, res) => {
  res.json("Welcome Admin 👑");
});

app.get("/api/protected", require("./middleware/authMiddleware"), (req, res) => {
  res.json("Welcome to protected dashboard 🚀");
});

app.listen(5000, () => console.log("Server running on port 5000"));

