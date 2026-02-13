const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "librarian"], default: "student" },
    // 🎓 New Fields for Students
    department: { type: String },
    year: { type: String },
    rollNumber: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);