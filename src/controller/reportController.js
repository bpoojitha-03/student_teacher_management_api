const Attendance = require("../models/attendance");
const Marks = require("../models/marks");
const ApiResponse = require("../utils/apiResponse");

// Attendance Summary
exports.attendanceSummary = async (req, res, next) => {
  try {
    const summary = await Attendance.aggregate([
      {
        $group: {
          _id: "$student",
          totalDays: { $sum: 1 },
          presentDays: {
            $sum: { $cond: [{ $eq: ["$status", "Present"] }, 1, 0] }
          }
        }
      }
    ]);

    res.json(new ApiResponse(true, "Attendance summary", summary));
  } catch (err) {
    next(err);
  }
};

// Top Performers
exports.topPerformers = async (req, res, next) => {
  try {
    const toppers = await Marks.aggregate([
      {
        $group: {
          _id: "$student",
          averageScore: { $avg: "$marksObtained" }
        }
      },
      { $sort: { averageScore: -1 } },
      { $limit: 5 }
    ]);

    res.json(new ApiResponse(true, "Top performers", toppers));
  } catch (err) {
    next(err);
  }
};
