let nextId = 1;
const tasks = [];
const validPriorities = ["low", "medium", "high"];

export function createTask({ title, priority = "medium" }) {
  if (typeof title !== "string" || title.trim().length === 0) {
    throw new Error("A task title is required.");
  }

  if (!validPriorities.includes(priority)) {
    throw new Error("Priority must be low, medium, or high.");
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    priority,
    completed: false,
  };
  tasks.push(task);
  return task;
}

export function listTasks() {
  return tasks.map((task) => ({ ...task }));
}

export function completeTask(id) {
  const task = tasks.find((item) => item.id === Number(id));
  if (!task) {
    throw new Error("Task not found.");
  }

  task.completed = true;
  return { ...task };
}

export function resetTasks() {
  tasks.length = 0;
  nextId = 1;
}
