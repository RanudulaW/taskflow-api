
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

    // Close database connection after all tests
    afterAll(async () => {
        await pool.end();
    });

});
