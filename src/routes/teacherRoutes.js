const express = require("express");
const router = express.Router();
const teacherController = require("../controller/teacherController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  teacherController.createTeacher
);

router.get(
  "/",
  authMiddleware,
  teacherController.getTeachers
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin"]),
  teacherController.updateTeacher
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin"]),
  teacherController.deleteTeacher
);

module.exports = router;
