const api = window.APP_CONFIG.apiUrl;
const list = document.getElementById("tasks");
const statusEl = document.getElementById("status");
async function request(path, options) {
  const res = await fetch(api + path, options);
  if (!res.ok) {
    throw new Error("Request failed: " + res.status);
  }
  return res.json();
}
async function loadTasks() {
  try {
    const tasks = await request("/tasks");
    list.innerHTML = "";
    tasks.forEach(function (task) {
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = task.title;
      const btn = document.createElement("button");
      btn.textContent = "Delete";
      btn.addEventListener("click", async function () {
        try {
          await request("/tasks/" + task.id, { method: "DELETE" });
          loadTasks();
        } catch (err) {
          statusEl.textContent = "Could not delete task.";
        }
      });
      li.appendChild(label);
      li.appendChild(btn);
      list.appendChild(li);
    });
    statusEl.textContent = "";
  } catch (err) {
    statusEl.textContent = "Could not load tasks.";
  }
}
document.getElementById("task-form").addEventListener("submit", async function (e) {
  e.preventDefault();
  const input = document.getElementById("title");
  try {
    await request("/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: input.value })
    });
    input.value = "";
    loadTasks();
  } catch (err) {
    statusEl.textContent = "Could not add task.";
  }
});
loadTasks();
