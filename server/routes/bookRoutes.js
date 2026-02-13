const express = require("express");
const router = express.Router();
const { 
    getBooks, 
    addBook, 
    deleteBook 
} = require("../controllers/bookController");

// @route   GET /api/books
// @desc    Get all books for the dashboard
router.get("/", getBooks);

// @route   POST /api/books
// @desc    Add a new book (Librarian task)
router.post("/", addBook);

// @route   DELETE /api/books/:id
// @desc    Delete a book from inventory (Librarian task)
router.delete("/:id", deleteBook);

module.exports = router;