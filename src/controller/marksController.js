const Marks = require("../models/marks");
const ApiResponse = require("../utils/apiResponse");

// Add Marks
exports.addMarks = async (req, res, next) => {
  try {
    const marks = await Marks.create(req.body);
    res.status(201).json(new ApiResponse(true, "Marks added", marks));
  } catch (err) {
    next(err);
  }
};

// Get Marks by Student
exports.getStudentMarks = async (req, res, next) => {
  try {
    const marks = await Marks.find({ student: req.params.id });
    res.json(new ApiResponse(true, "Marks fetched", marks));
  } catch (err) {
    next(err);
  }
};
