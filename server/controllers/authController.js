const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Transaction = require("../models/Transaction");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// @route   POST /api/auth/register
// @desc    Register user with University Details
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, department, year, rollNumber } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      // Save university details ONLY if role is student
      department: role === "student" ? department : undefined,
      year: role === "student" ? year : undefined,
      rollNumber: role === "student" ? rollNumber : undefined,
    });

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// @route   POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
});

// @route   GET /api/auth/users
// @desc    Get all students with their borrowed books (For Librarian)
router.get("/users", async (req, res) => {
  try {
    // 1. Find all users who are students
    const users = await User.find({ role: 'student' }).select("-password");

    // 2. For each student, find their transactions and populate book titles
    const usersWithBooks = await Promise.all(users.map(async (user) => {
      const userTransactions = await Transaction.find({ userId: user._id })
        .populate("bookId", "title") 
        .exec();
      
      return {
        ...user.toObject(),
        borrowedBooks: userTransactions
      };
    }));

    res.json(usersWithBooks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching student data" });
  }
});

module.exports = router;