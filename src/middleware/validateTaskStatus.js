export const validateTaskStatus = (req, res, next) => {
    const { status } = req.body;

    const validStatuses = [
        "Pending",
        "In Progress",
        "Completed"
    ];

    if (!status || typeof status !== "string") {
        return res.status(400).json({
            message: "Status is required"
        });
    }

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid status. Use Pending, In Progress, or Completed"
        });
    }

    next();
};