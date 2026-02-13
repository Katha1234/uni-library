const Book = require("../models/Book");

// GET ALL BOOKS
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Error fetching books", error: error.message });
  }
};

// ADD NEW BOOK
exports.addBook = async (req, res) => {
  try {
    const { title, author, isbn, category, totalCopies } = req.body;
    const bookExists = await Book.findOne({ isbn });
    if (bookExists) {
      return res.status(400).json({ message: "Book already exists" });
    }
    const book = await Book.create({
      title, author, isbn, category, totalCopies,
      availableCopies: totalCopies,
    });
    res.status(201).json({ message: "Book added successfully", book });
  } catch (error) {
    res.status(500).json({ message: "Error adding book", error: error.message });
  }
};

// DELETE BOOK 👈 (MAKE SURE THIS IS HERE)
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    await Book.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting book", error: error.message });
  }
};