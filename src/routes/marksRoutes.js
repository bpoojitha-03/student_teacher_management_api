const express = require("express");
const router = express.Router();

// 1. Fixed path from "controllers" to "controller"
const marksController = require("../controller/marksController");

// 2. Import Middlewares
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Route: Add Marks (Restricted to Admin and Teacher)
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin", "teacher"]),
  marksController.addMarks
);

// Route: Get Marks by Student ID (Accessible by any logged-in user)
router.get(
  "/student/:id",
  authMiddleware,
  marksController.getStudentMarks
);

module.exports = router;