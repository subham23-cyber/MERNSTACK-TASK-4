const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");

const JWT_SECRET = process.env.JWT_SECRET || "secretkey";

// In-memory fallback store if MongoDB connection is unavailable
const inMemoryUsers = [];

// Helper to check DB connectivity
const isDbConnected = () => {
  const mongoose = require("mongoose");
  return mongoose.connection.readyState === 1;
};

// ==========================================
// REGISTER ROUTE
// Sample requirement matching PDF: app.post("/register", ...)
// ==========================================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide all required fields: name, email, password" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (isDbConnected()) {
      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(400).json({ message: "User with this email already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({
        name,
        email: normalizedEmail,
        password: hashedPassword,
      });

      await newUser.save();

      const token = jwt.sign(
        { id: newUser._id, name: newUser.name, email: newUser.email },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      return res.status(201).json({
        message: "User Registered Successfully",
        token,
        user: { id: newUser._id, name: newUser.name, email: newUser.email },
      });
    } else {
      // In-Memory Fallback
      const existingUser = inMemoryUsers.find((u) => u.email === normalizedEmail);
      if (existingUser) {
        return res.status(400).json({ message: "User with this email already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const fakeId = "user_" + Date.now();
      const newUser = {
        _id: fakeId,
        name,
        email: normalizedEmail,
        password: hashedPassword,
        createdAt: new Date(),
      };

      inMemoryUsers.push(newUser);

      const token = jwt.sign(
        { id: newUser._id, name: newUser.name, email: newUser.email },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      return res.status(201).json({
        message: "User Registered Successfully (Demo Mode)",
        token,
        user: { id: newUser._id, name: newUser.name, email: newUser.email },
      });
    }
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Server error during registration", error: error.message });
  }
});

// ==========================================
// LOGIN ROUTE
// Sample requirement matching PDF: app.post("/login", ...)
// ==========================================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please provide both email and password" });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (isDbConnected()) {
      const user = await User.findOne({ email: normalizedEmail });
      if (!user) {
        return res.status(400).json({ message: "Invalid Credentials" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid Credentials" });
      }

      const token = jwt.sign(
        { id: user._id, name: user.name, email: user.email },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      return res.json({
        message: "Login successful",
        token,
        user: { id: user._id, name: user.name, email: user.email },
      });
    } else {
      // In-Memory Fallback
      const user = inMemoryUsers.find((u) => u.email === normalizedEmail);
      if (!user) {
        return res.status(400).json({ message: "Invalid Credentials" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid Credentials" });
      }

      const token = jwt.sign(
        { id: user._id, name: user.name, email: user.email },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      return res.json({
        message: "Login successful (Demo Mode)",
        token,
        user: { id: user._id, name: user.name, email: user.email },
      });
    }
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Server error during login", error: error.message });
  }
});

// ==========================================
// PROTECTED ROUTE (/profile)
// Sample requirement matching PDF: /profile
// ==========================================
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    if (isDbConnected()) {
      const user = await User.findById(userId).select("-password");
      if (!user) {
        // Fallback to token decoded data if record not found
        return res.json({
          user: {
            id: req.user.id,
            name: req.user.name,
            email: req.user.email,
          },
          message: "Protected user profile retrieved successfully",
        });
      }
      return res.json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
        message: "Protected user profile retrieved successfully",
      });
    } else {
      const user = inMemoryUsers.find((u) => u._id === userId);
      return res.json({
        user: {
          id: req.user.id,
          name: user ? user.name : req.user.name,
          email: user ? user.email : req.user.email,
          createdAt: user ? user.createdAt : new Date(),
        },
        message: "Protected user profile retrieved successfully (Demo Mode)",
      });
    }
  } catch (error) {
    console.error("Profile Error:", error);
    return res.status(500).json({ message: "Server error fetching profile", error: error.message });
  }
});

module.exports = router;
