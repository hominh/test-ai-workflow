import test from "node:test";
import assert from "node:assert/strict";
import { completeTask, createTask, listTasks, resetTasks } from "../src/task-store.js";

test.beforeEach(() => resetTasks());

test("creates and lists a task", () => {
  const task = createTask({ title: "Learn agent workflows" });

  assert.deepEqual(task, { id: 1, title: "Learn agent workflows", completed: false });
  assert.deepEqual(listTasks(), [task]);
});

test("marks an existing task as complete", () => {
  const task = createTask({ title: "Review pull request" });

  assert.deepEqual(completeTask(task.id), { ...task, completed: true });
});

test("rejects an empty task title", () => {
  assert.throws(() => createTask({ title: "  " }), /title is required/);
});
