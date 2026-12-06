
import request from "supertest";
import app from "../src/app.js";

describe("TaskFlow API Tests", () => {

    test("GET / should return API running message", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);

        expect(response.text).toBe(
            "TaskFlow API is running!"
        );

    });

});
