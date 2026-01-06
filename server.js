require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/students", require("./src/routes/studentRoutes"));
app.use("/api/teachers", require("./src/routes/teacherRoutes"));
app.use("/api/attendance", require("./src/routes/attendanceRoutes"));
app.use("/api/marks", require("./src/routes/marksRoutes"));
app.use("/api/reports", require("./src/routes/reportRoutes"));
app.use("/api/classes", require("./src/routes/classRoutes"));


// Root route
app.get("/", (req, res) => {
  res.send("Student-Teacher Management API is running...");
});

// Error handler (LAST)
app.use(errorHandler);

// Start server AFTER DB connection
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
