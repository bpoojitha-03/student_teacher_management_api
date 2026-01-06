const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  studentController.createStudent
);

router.get(
  "/",
  authMiddleware,
  studentController.getStudents
);

router.get(
  "/:id",
  authMiddleware,
  studentController.getStudentById
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin"]),
  studentController.updateStudent
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin"]),
  studentController.deleteStudent
);

module.exports = router;
