const express = require("express");
const router = express.Router();
const reportController = require("../controller/reportController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
  "/attendance-summary",
  authMiddleware,
  roleMiddleware(["admin", "teacher"]),
  reportController.attendanceSummary
);

router.get(
  "/top-performers",
  authMiddleware,
  roleMiddleware(["admin", "teacher"]),
  reportController.topPerformers
);

module.exports = router;
