
const mongoose = require("mongoose");
const Task = require("../models/Task");

// CREATE TASK
const createTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body || {};

    // Validate title
    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Title is required and must not exceed 100 characters.",
      });
    }

    // Validate description
    if (
      description !== undefined &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be a string.",
      });
    }

    // Validate completion status
    if (
      isCompleted !== undefined &&
      typeof isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "isCompleted must be a boolean.",
      });
    }

    // Validate due date
    if (
      dueDate !== undefined &&
      dueDate !== null &&
      (
        typeof dueDate !== "string" ||
        dueDate.trim() === "" ||
        Number.isNaN(Date.parse(dueDate))
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid due date.",
      });
    }

    const task = await Task.create({
      title,
      description,
      isCompleted,
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL TASKS
const getAllTasks = async (req, res, next) => {
  try {
    const { completed } = req.query;

    const filter = {};

    if (completed !== undefined) {
      if (completed !== "true" && completed !== "false") {
        return res.status(400).json({
          success: false,
          message: "Completed must be true or false.",
        });
      }

      filter.isCompleted = completed === "true";
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE TASK
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID format.",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE TASK
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const body = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID format.",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "isCompleted",
      "dueDate",
    ];

    const updates = Object.keys(body);

    if (
      updates.length === 0 ||
      updates.some((field) => !allowedFields.includes(field))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or empty update fields.",
      });
    }

    // Validate title
    if (
      "title" in body &&
      (
        typeof body.title !== "string" ||
        !body.title.trim() ||
        body.title.trim().length > 100
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Title is required and must not exceed 100 characters.",
      });
    }

    // Validate description
    if (
      "description" in body &&
      typeof body.description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be a string.",
      });
    }

    // Validate completion status
    if (
      "isCompleted" in body &&
      typeof body.isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "isCompleted must be a boolean.",
      });
    }

    // Validate due date
    if (
      "dueDate" in body &&
      body.dueDate !== null &&
      (
        typeof body.dueDate !== "string" ||
        body.dueDate.trim() === "" ||
        Number.isNaN(Date.parse(body.dueDate))
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid due date.",
      });
    }

    const task = await Task.findByIdAndUpdate(
      id,
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE TASK
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID format.",
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// EXPORT CONTROLLERS
module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
