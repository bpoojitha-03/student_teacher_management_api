const Student = require("../models/student");
const ApiResponse = require("../utils/apiResponse");

// Create Student
exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(new ApiResponse(true, "Student created", student));
  } catch (err) {
    next(err);
  }
};

// Get All Students (search + pagination)
exports.getStudents = async (req, res, next) => {
  try {
    const { name, page = 1, limit = 10 } = req.query;

    const query = name
      ? { name: { $regex: name, $options: "i" } }
      : {};

    const students = await Student.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(new ApiResponse(true, "Students fetched", students));
  } catch (err) {
    next(err);
  }
};

// Get Single Student
exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student)
      return res.status(404).json(new ApiResponse(false, "Student not found"));

    res.json(new ApiResponse(true, "Student fetched", student));
  } catch (err) {
    next(err);
  }
};

// Update Student
exports.updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!student)
      return res.status(404).json(new ApiResponse(false, "Student not found"));

    res.json(new ApiResponse(true, "Student updated", student));
  } catch (err) {
    next(err);
  }
};

// Delete Student
exports.deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student)
      return res.status(404).json(new ApiResponse(false, "Student not found"));

    res.json(new ApiResponse(true, "Student deleted"));
  } catch (err) {
    next(err);
  }
};
