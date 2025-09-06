const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const btnAdd = document.getElementById("btnAdd");
const btnDeleteAll = document.getElementById("btnDeleteAll");
const taskList = document.getElementById("taskList");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  tasks.forEach((task, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${task.text}</td>
      <td>${task.date || "-"}</td>
      <td class="${task.done ? "status-done" : "status-pending"}">
        ${task.done ? "Done" : "Pending"}
      </td>
      <td>
        <button class="action-btn" onclick="toggleTask(${index})">✔</button>
        <button class="action-btn" onclick="deleteTask(${index})">❌</button>
      </td>
    `;

    taskList.appendChild(row);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  const date = dueDate.value;

  if (text === "") return;

  tasks.push({ text, date, done: false });
  taskInput.value = "";
  dueDate.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

btnAdd.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

btnDeleteAll.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});

renderTasks();
