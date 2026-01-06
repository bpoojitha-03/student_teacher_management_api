const express = require("express");
const router = express.Router();
const classController = require("../controller/classController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  classController.createClass
);

router.get(
  "/",
  authMiddleware,
  classController.getClasses
);

module.exports = router;
