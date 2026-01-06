const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
    className: { type: String, required: true, unique: true }, // e.g., "10-A"
    teacherId: { 
        type: mongoose.Schema.Types.ObjectId, ref: "teacher",required: true },
    roomNumber: { type: String }}, { timestamps: true });

module.exports = mongoose.model("Class", classSchema);