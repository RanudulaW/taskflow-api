export const validateTask = (req, res, next) => {
    const { title, status, priority } = req.body;

    // Validate title
    if (!title || typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({
            message: "Task title is required and cannot be empty"
        });
    }

    // Validate status
    const validStatuses = ["Pending", "In Progress", "Completed"];

    if (status && !validStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid status. Use Pending, In Progress, or Completed"
        });
    }

    // Validate priority
    const validPriorities = ["Low", "Medium", "High"];

    if (priority && !validPriorities.includes(priority)) {
        return res.status(400).json({
            message: "Invalid priority. Use Low, Medium, or High"
        });
    }

    // Continue to the controller if validation passes
    next();
};