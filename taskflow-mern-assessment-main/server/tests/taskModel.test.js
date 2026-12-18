import test from "node:test";
import assert from "node:assert/strict";
import Task from "../models/Task.js";

test("task requires a title", async () => {
  const task = new Task({ description: "A task without a title" });
  await assert.rejects(task.validate(), { name: "ValidationError" });
});

test("task trims title and description and defaults to pending", async () => {
  const task = new Task({ title: "  Learn MERN  ", description: "  Build an app  " });
  await task.validate();
  assert.equal(task.title, "Learn MERN");
  assert.equal(task.description, "Build an app");
  assert.equal(task.completed, false);
});

test("task rejects a title longer than 120 characters", async () => {
  const task = new Task({ title: "x".repeat(121) });
  await assert.rejects(task.validate(), { name: "ValidationError" });
});

test("task rejects a description longer than 1000 characters", async () => {
  const task = new Task({ title: "Valid title", description: "x".repeat(1001) });
  await assert.rejects(task.validate(), { name: "ValidationError" });
});
