import http from "node:http";
import { completeTask, createTask, listTasks } from "./task-store.js";

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { "content-type": "application/json" });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) body += chunk;
  return body ? JSON.parse(body) : {};
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.method === "GET" && request.url === "/health") {
      return sendJson(response, 200, { status: "ok" });
    }

    if (request.method === "GET" && request.url === "/tasks") {
      return sendJson(response, 200, listTasks());
    }

    if (request.method === "POST" && request.url === "/tasks") {
      return sendJson(response, 201, createTask(await readJson(request)));
    }

    const match = request.url?.match(/^\/tasks\/(\d+)\/complete$/);
    if (request.method === "PATCH" && match) {
      return sendJson(response, 200, completeTask(match[1]));
    }

    return sendJson(response, 404, { error: "Route not found." });
  } catch (error) {
    return sendJson(response, 400, { error: error.message });
  }
});

server.listen(process.env.PORT || 3000, () => {
  console.log("Task API listening on http://localhost:3000");
});
