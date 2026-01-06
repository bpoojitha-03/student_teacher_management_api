const Class = require("../models/class");
const ApiResponse = require("../utils/apiResponse");

// Create Class
exports.createClass = async (req, res, next) => {
  try {
    const classData = await Class.create(req.body);
    res.status(201).json(new ApiResponse(true, "Class created", classData));
  } catch (err) {
    next(err);
  }
};

// Get All Classes
exports.getClasses = async (req, res, next) => {
  try {
    const classes = await Class.find();
    res.json(new ApiResponse(true, "Classes fetched", classes));
  } catch (err) {
    next(err);
  }
};
