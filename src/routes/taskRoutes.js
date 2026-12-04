
import express from "express";

import {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask
} from "../controllers/taskController.js";

import { validateTask } from "../middleware/validateTask.js";
import { validateTaskId } from "../middleware/validateTaskId.js";
import { validateTaskStatus } from "../middleware/validateTaskStatus.js";

const router = express.Router();

// Create a new task
router.post("/", validateTask, createTask);

// Retrieve all tasks
router.get("/", getAllTasks);

// Retrieve a single task by ID
router.get("/:id", validateTaskId, getTaskById);

// Update all editable task fields
router.put("/:id", validateTaskId, validateTask, updateTask);

// Update only the task status
router.patch("/:id/status", validateTaskId, validateTaskStatus, updateTaskStatus);

// Delete a task
router.delete("/:id", validateTaskId, deleteTask);

export default router;
