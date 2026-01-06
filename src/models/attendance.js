
const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
    studentId: {type: mongoose.Schema.Types.ObjectId, ref: "student", required: true},
    date: {type: Date, required: true},
    status: {type: String, enum: ["Present", "Absent", "Late"], required: true}, 
    classId: { type: String, required: true }
    
}, { timestamps: true });  

module.exports = mongoose.model("attendance", attendanceSchema);