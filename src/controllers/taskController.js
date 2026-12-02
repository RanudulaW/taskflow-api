import pool from "../config/db.js";

export const createTask = async (req, res) => {
    try {
        const { title, description, status, priority } = req.body;

        const result = await pool.query(
            `INSERT INTO tasks (title, description, status, priority)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                title,
                description,
                status || "Pending",
                priority || "Medium"
            ]
        );

        res.status(201).json({
            message: "Task created successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Error creating task:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const getAllTasks = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks ORDER BY id ASC"
        );

        res.status(200).json({
            message: "Tasks retrieved successfully",
            tasks: result.rows
        });

    } catch (error) {
        console.error("Error retrieving tasks:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM tasks WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task retrieved successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Error retrieving task:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status, priority } = req.body;

        const result = await pool.query(
            `UPDATE tasks
             SET title = $1,
                 description = $2,
                 status = $3,
                 priority = $4
             WHERE id = $5
             RETURNING *`,
            [title, description, status, priority, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Error updating task:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const result = await pool.query(
            `UPDATE tasks
             SET status = $1
             WHERE id = $2
             RETURNING *`,
            [status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task status updated successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Error updating task status:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM tasks WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully",
            task: result.rows[0]
        });

    } catch (error) {
        console.error("Error deleting task:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};