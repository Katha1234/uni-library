const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// @route   POST /api/auth/register
// @desc    Register a new user (Student or Librarian)
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, department, year, rollNumber } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User with the new fields
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      department: role === "student" ? department : undefined,
      year: role === "student" ? year : undefined,
      rollNumber: role === "student" ? rollNumber : undefined,
    });

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/auth/users
// @desc    Get all users (Used by Librarian to manage students)
// @route   GET /api/auth/users
// @desc    Get all users with their borrowed books history
router.get("/users", async (req, res) => {
  try {
    // We fetch only students and exclude passwords
    const users = await User.find({ role: 'student' }).select("-password");
    
    // We need to import these models to perform the lookup
    const Transaction = require("../models/Transaction");
    const Book = require("../models/Book");

    // Map through users and attach their transactions
    const usersWithBooks = await Promise.all(users.map(async (user) => {
      const userTransactions = await Transaction.find({ userId: user._id })
        .populate("bookId", "title") // Get the book title from the Book model
        .exec();
      
      return {
        ...user.toObject(),
        borrowedBooks: userTransactions
      };
    }));

    res.json(usersWithBooks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users with books", error });
  }
});

module.exports = router;