const Attendance = require("../models/attendance");
const ApiResponse = require("../utils/apiResponse");

// Mark Attendance
exports.markAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.create(req.body);
    res.status(201).json(new ApiResponse(true, "Attendance marked", attendance));
  } catch (err) {
    next(err);
  }
};

// Update Attendance
exports.updateAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(
      req.body.id,
      req.body,
      { new: true }
    );
    res.json(new ApiResponse(true, "Attendance updated", attendance));
  } catch (err) {
    next(err);
  }
};

// Get Attendance by Student
exports.getStudentAttendance = async (req, res, next) => {
  try {
    const records = await Attendance.find({ student: req.params.id });
    res.json(new ApiResponse(true, "Attendance fetched", records));
  } catch (err) {
    next(err);
  }
};

// Get Attendance by Class
exports.getClassAttendance = async (req, res, next) => {
  try {
    const records = await Attendance.find({ class: req.params.classId });
    res.json(new ApiResponse(true, "Class attendance fetched", records));
  } catch (err) {
    next(err);
  }
};
