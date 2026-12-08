
import request from "supertest";
import app from "../src/app.js";
import pool from "../src/config/db.js";

describe("TaskFlow API Tests", () => {

    // Test 1: Check API availability
    test("GET / should return API running message", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);

        expect(response.text).toBe(
            "TaskFlow API is running!"
        );

    });

    // Test 2: Retrieve all tasks
    test("GET /api/tasks should return all tasks", async () => {

        const response = await request(app).get("/api/tasks");

        expect(response.statusCode).toBe(200);

        expect(response.body.message).toBe(
            "Tasks retrieved successfully"
        );

        expect(Array.isArray(response.body.tasks)).toBe(true);

    });

    // Test 3: Create a new task
    test("POST /api/tasks should create a new task", async () => {

        const newTask = {
            title: "Learn Automated Testing",
            description: "Practice Jest and Supertest",
            status: "Pending",
            priority: "High"
        };

        const response = await request(app)
            .post("/api/tasks")
            .send(newTask);

        expect(response.statusCode).toBe(201);

        expect(response.body.task.title).toBe(
            "Learn Automated Testing"
        );

        expect(response.body.task.status).toBe("Pending");

    });

    // Test 4: Retrieve a single task by ID
    test("GET /api/tasks/:id should return a single task", async () => {

        const newTask = {
            title: "Test Retrieve Single Task",
            description: "Testing GET task by ID",
            status: "Pending",
            priority: "Medium"
        };

        const createResponse = await request(app)
            .post("/api/tasks")
            .send(newTask);

        const taskId = createResponse.body.task.id;

        const response = await request(app)
            .get(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.task.id).toBe(taskId);

        expect(response.body.task.title).toBe(
            "Test Retrieve Single Task"
        );

    });

    // Test 5: Update an existing task using PUT
    test("PUT /api/tasks/:id should update a task", async () => {

        const newTask = {
            title: "Task Before Update",
            description: "Original description",
            status: "Pending",
            priority: "Low"
        };

        const createResponse = await request(app)
            .post("/api/tasks")
            .send(newTask);

        const taskId = createResponse.body.task.id;

        const updatedTask = {
            title: "Task After Update",
            description: "Updated description",
            status: "In Progress",
            priority: "High"
        };

        const response = await request(app)
            .put(`/api/tasks/${taskId}`)
            .send(updatedTask);

        expect(response.statusCode).toBe(200);

        expect(response.body.task.title).toBe(
            "Task After Update"
        );

    });

    // Test 6: Update task status using PATCH
    test("PATCH /api/tasks/:id/status should update task status", async () => {

        const newTask = {
            title: "Test PATCH Request",
            description: "Testing partial task update",
            status: "Pending",
            priority: "Medium"
        };

        const createResponse = await request(app)
            .post("/api/tasks")
            .send(newTask);

        const taskId = createResponse.body.task.id;

        const response = await request(app)
            .patch(`/api/tasks/${taskId}/status`)
            .send({
                status: "Completed"
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.task.status).toBe("Completed");

    });

    // Test 7: Delete an existing task
    test("DELETE /api/tasks/:id should delete a task", async () => {

        const newTask = {
            title: "Test Delete Request",
            description: "Testing task deletion",
            status: "Pending",
            priority: "Low"
        };

        // Create a task first
        const createResponse = await request(app)
            .post("/api/tasks")
            .send(newTask);

        const taskId = createResponse.body.task.id;

        // Delete the created task
        const response = await request(app)
            .delete(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(200);

        // Verify that the task no longer exists
        const getResponse = await request(app)
            .get(`/api/tasks/${taskId}`);

        expect(getResponse.statusCode).toBe(404);

    });

    // Close database connection after all tests
    afterAll(async () => {
        await pool.end();
    });

});
