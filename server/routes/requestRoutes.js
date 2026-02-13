const express = require("express");
const router = express.Router();
const BookRequest = require("../models/BookRequest");

// @route POST /api/requests
// @desc Create a new book request
router.post("/", async (req, res) => {
  try {
    const { userId, title, author, isbn } = req.body;
    await BookRequest.create({ userId, title, author, isbn });
    res.status(201).json({ message: "Request submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error submitting request" });
  }
});

// @route GET /api/requests/:userId
// @desc Get requests for a specific user
router.get("/:userId", async (req, res) => {
  try {
    const requests = await BookRequest.find({ userId: req.params.userId });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching requests" });
  }
});

module.exports = router;