const express = require("express");
const router = express.Router();
const attendanceController = require("../controller/attendanceController");
const authMiddleware = require("../middleware/authMiddleware");

router.post(
  "/mark",
  authMiddleware,
  attendanceController.markAttendance
);

router.put(
  "/update",
  authMiddleware,
  attendanceController.updateAttendance
);

router.get(
  "/student/:id",
  authMiddleware,
  attendanceController.getStudentAttendance
);

router.get(
  "/class/:classId",
  authMiddleware,
  attendanceController.getClassAttendance
);

module.exports = router;
