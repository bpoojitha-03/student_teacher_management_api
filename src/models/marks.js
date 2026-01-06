const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema({
    studentId: {type: mongoose.Schema.Types.ObjectId, ref: "student", required: true },
    subject: { type: String, required: true },
    score: { type: Number, required: true },totalMarks: { type: Number, default: 100 },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "teacher" }
}, { timestamps: true });

module.exports = mongoose.model("marks", marksSchema);