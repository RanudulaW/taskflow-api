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