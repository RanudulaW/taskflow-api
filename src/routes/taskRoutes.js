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

const router = express.Router();

router.post("/", validateTask, createTask);
router.get("/", getAllTasks);
router.get("/:id", getTaskById);
router.put("/:id", validateTask, updateTask);
router.patch("/:id/status", updateTaskStatus);
router.delete("/:id", deleteTask);

export default router;