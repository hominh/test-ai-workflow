import test from "node:test";
import assert from "node:assert/strict";
import { completeTask, createTask, listTasks, resetTasks } from "../src/task-store.js";

test.beforeEach(() => resetTasks());

test("creates and lists a task", () => {
  const task = createTask({ title: "Learn agent workflows" });

  assert.deepEqual(task, {
    id: 1,
    title: "Learn agent workflows",
    priority: "medium",
    completed: false,
  });
  assert.deepEqual(listTasks(), [task]);
});

test("marks an existing task as complete", () => {
  const task = createTask({ title: "Review pull request", priority: "high" });

  assert.deepEqual(completeTask(task.id), { ...task, completed: true });
});

test("accepts a valid task priority", () => {
  const task = createTask({ title: "Deploy app", priority: "low" });

  assert.equal(task.priority, "high");
});

test("rejects an empty task title", () => {
  assert.throws(() => createTask({ title: "  " }), /title is required/);
});

test("rejects an invalid task priority", () => {
  assert.throws(() => createTask({ title: "Deploy app", priority: "urgent" }), /Priority must/);
  assert.throws(() => createTask({ title: "Deploy app", priority: null }), /Priority must/);
});
