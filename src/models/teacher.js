const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
    name: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    department: { type: String },
    subject: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("teacher", teacherSchema);
