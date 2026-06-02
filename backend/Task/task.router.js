const express = require("express");

const router = express.Router();


const {
  assignTask,
  getAllTasks,
  getMyTasks,
  updateTaskStatus,
  deleteTask,
  deleteEmployee,
} = require("./task.controller");
const { auth, isAdmin, isEmployee } = require("../middleware/auth.js");

router.post(
  "/assignTask",
  auth,
  isAdmin,
  assignTask
);

router.get(
  "/getAllTasks",
  auth,
  isAdmin,
  getAllTasks
);

router.get(
  "/getMyTasks",
  auth,
  isEmployee,
  getMyTasks
);

router.put(
  "/updateTaskStatus/:taskId",
  auth,
  isEmployee,
  updateTaskStatus
);

router.delete(
  "/deleteTask/:taskId",
  auth,
  isAdmin,
  deleteTask
);

router.delete(
  "/deleteEmployee/:employeeId",
  auth,
  isAdmin,
  deleteEmployee
);

module.exports = router;