const Transaction = require("../models/Transaction");
const Book = require("../models/Book");

// @desc    Issue a book
// @route   POST /api/transactions/issue
exports.issueBook = async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    // 1. Check if book exists and is available
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    if (book.availableCopies < 1) {
      return res.status(400).json({ message: "Book out of stock" });
    }

    // 2. Check if student already has an active issue of this same book
    const existingIssue = await Transaction.findOne({ userId, bookId, status: "issued" });
    if (existingIssue) {
      return res.status(400).json({ message: "You have already issued this book" });
    }

    // 3. Create Transaction (Due in 15 days)
    const transaction = await Transaction.create({
      userId,
      bookId,
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), 
      status: "issued",
    });

    // 4. Decrease Available Copies
    book.availableCopies -= 1;
    await book.save();

    res.status(201).json({ message: "Book issued successfully", transaction });
  } catch (error) {
    res.status(500).json({ message: "Error issuing book", error: error.message });
  }
};

// @desc    Return a book
// @route   POST /api/transactions/return
exports.returnBook = async (req, res) => {
  try {
    const { transactionId } = req.body;

    // 1. Find Transaction
    const transaction = await Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction record not found" });
    }
    if (transaction.status === "returned") {
      return res.status(400).json({ message: "Book already returned" });
    }

    // 2. Update Transaction Status
    transaction.returnDate = Date.now();
    transaction.status = "returned";
    await transaction.save();

    // 3. Increase Available Copies in Book inventory
    const book = await Book.findById(transaction.bookId);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    res.status(200).json({ message: "Book returned successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error returning book", error: error.message });
  }
};

// @desc    Get all transactions (For Librarian Monitor)
// @route   GET /api/transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("userId", "name rollNumber email") // Get student info
      .populate("bookId", "title author")          // Get book info
      .sort("-createdAt");                         // Newest transactions first
      
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching transactions", error: error.message });
  }
};