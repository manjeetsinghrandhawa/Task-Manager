const express = require("express");
const app = express();

const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// Route Imports
const userRoutes = require("./User/user.router");
const taskRoutes = require("./Task/task.router");

// Database Connection
const connectDB = require("./config/database");

// Config
dotenv.config();

const PORT = process.env.PORT || 8000;

// Database Connection
connectDB();

// Middlewares
app.use(express.json());

app.use(cookieParser());

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

// Routes
app.use("/api/v1/user", userRoutes);

app.use("/api/v1/task", taskRoutes);

// Default Route
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Task Manager Server is running successfully",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});