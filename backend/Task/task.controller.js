const Task = require("./task.model");
const User = require("../User/user.model");

exports.assignTask = async (req, res) => {
  try {
    const {
      name,
      description,
      assignedTo,
      dueDate,
    } = req.body;

    // Validation
    if (
      !name ||
      !description ||
      !assignedTo ||
      !dueDate
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Verify Employee Exists
    const employee = await User.findById(
      assignedTo
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    if (employee.role !== "Employee") {
      return res.status(400).json({
        success: false,
        message:
          "Task can only be assigned to employees",
      });
    }

    // Create Task
    const task = await Task.create({
      name,
      description,
      assignedTo,
      assignedBy: req.user.id,
      dueDate,
    });

    return res.status(201).json({
      success: true,
      message: "Task assigned successfully",
      task,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to assign task",
    });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedBy: req.user.id,
    })
      .populate(
        "assignedTo",
        "firstName lastName email"
      )
      .populate(
        "assignedBy",
        "firstName lastName email"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalTasks: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};

exports.getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.user.id,
    })
      .populate(
        "assignedBy",
        "firstName lastName email"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalTasks: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Completed",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Employee can update only his own task
    if (
      task.assignedTo.toString() !==
      req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not authorized to update this task",
      });
    }

    task.status = status;
    await task.save();

    return res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      task,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to update task status",
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findOneAndDelete({
      _id: taskId,
      assignedBy: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const employee = await User.findById(employeeId);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    if (employee.role !== "Employee") {
      return res.status(400).json({
        success: false,
        message: "Only employees can be deleted",
      });
    }

    await Task.deleteMany({
      assignedTo: employeeId,
    });
    await employee.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete employee",
    });
  }
};