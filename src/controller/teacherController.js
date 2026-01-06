const Teacher = require("../models/teacher");
const ApiResponse = require("../utils/apiResponse");

// Create Teacher
exports.createTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.create(req.body);
    res.status(201).json(new ApiResponse(true, "Teacher created", teacher));
  } catch (err) {
    next(err);
  }
};

// Get All Teachers
exports.getTeachers = async (req, res, next) => {
  try {
    const teachers = await Teacher.find();
    res.json(new ApiResponse(true, "Teachers fetched", teachers));
  } catch (err) {
    next(err);
  }
};

// Update Teacher
exports.updateTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!teacher)
      return res.status(404).json(new ApiResponse(false, "Teacher not found"));

    res.json(new ApiResponse(true, "Teacher updated", teacher));
  } catch (err) {
    next(err);
  }
};

// Delete Teacher
exports.deleteTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher)
      return res.status(404).json(new ApiResponse(false, "Teacher not found"));

    res.json(new ApiResponse(true, "Teacher deleted"));
  } catch (err) {
    next(err);
  }
};
