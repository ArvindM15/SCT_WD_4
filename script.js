const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  if (taskText === "") return;

  const li = document.createElement("li");

  const info = document.createElement("div");
  info.className = "task-info";
  info.innerHTML = `
    <div>${taskText}</div>
    <div class="task-date">${taskDate ? taskDate : ""}</div>
  `;

  const actions = document.createElement("div");
  actions.className = "actions";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.className = "complete";
  completeBtn.onclick = () => li.classList.toggle("completed");

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏";
  editBtn.className = "edit";
  editBtn.onclick = () => editTask(info);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.className = "delete";
  deleteBtn.onclick = () => li.remove();

  actions.append(completeBtn, editBtn, deleteBtn);
  li.append(info, actions);
  taskList.appendChild(li);

  taskInput.value = "";
  dateInput.value = "";
}

function editTask(info) {
  const taskText = info.children[0];
  const newText = prompt("Edit task:", taskText.textContent);
  if (newText !== null && newText.trim() !== "") {
    taskText.textContent = newText;
  }
}
