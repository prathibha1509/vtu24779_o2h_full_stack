const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");

const MONGO_TEST_URI = "mongodb://localhost:27017/taskportal_tasks_test";

beforeAll(async () => {
  await mongoose.connect(MONGO_TEST_URI);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

let token;
let createdTaskId;

beforeAll(async () => {
  const res = await request(app).post("/auth/register").send({
    name: "Task Tester",
    email: "tasktester@example.com",
    password: "password123",
  });
  token = res.body.token;
});

describe("Tasks API", () => {
  it("should return empty tasks initially", async () => {
    const res = await request(app)
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.tasks).toHaveLength(0);
    expect(res.body.stats.total).toBe(0);
  });

  it("should create a new task", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Build Login Page",
        description: "Create a fully responsive login page with validation",
        status: "Pending",
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Build Login Page");
    expect(res.body.status).toBe("Pending");
    createdTaskId = res.body._id;
  });

  it("should fail to create task with short description", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Short Task",
        description: "Too short",
        status: "Pending",
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/20 characters/i);
  });

  it("should fail to create task without title", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        description: "This description is long enough to pass validation",
        status: "Pending",
      });
    expect(res.statusCode).toBe(400);
  });

  it("should get all tasks with stats", async () => {
    const res = await request(app)
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.tasks.length).toBeGreaterThan(0);
    expect(res.body.stats).toHaveProperty("total");
    expect(res.body.stats).toHaveProperty("pending");
    expect(res.body.stats).toHaveProperty("completed");
  });

  it("should update task status to Completed", async () => {
    const res = await request(app)
      .put(`/tasks/${createdTaskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "Completed" });
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("Completed");
  });

  it("should filter tasks by status", async () => {
    const res = await request(app)
      .get("/tasks?status=Completed")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.tasks.every((t) => t.status === "Completed")).toBe(true);
  });

  it("should search tasks by title", async () => {
    const res = await request(app)
      .get("/tasks?search=Login")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.tasks.length).toBeGreaterThan(0);
  });

  it("should delete a task", async () => {
    const res = await request(app)
      .delete(`/tasks/${createdTaskId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toMatch(/deleted/i);
  });

  it("should return 401 without token", async () => {
    const res = await request(app).get("/tasks");
    expect(res.statusCode).toBe(401);
  });
});
