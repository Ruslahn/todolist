let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Инициализация при загрузке
document.addEventListener("DOMContentLoaded", function () {
  renderTasks();
  updateTaskCount();
});

// Добавление задачи
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const text = taskInput.value.trim();

  if (text) {
    const task = {
      id: Date.now(),
      text: text,
      completed: false,
      createdAt: formatDate(),
    };
    tasks.push(task);
    saveTasks();
    renderTasks();
    updateTaskCount();
    taskInput.value = "";
    taskInput.focus();
  }
}

// Сохранение в localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Отображение задач
function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
            <input type="checkbox" class="task-checkbox" 
                   ${task.completed ? "checked" : ""} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${task.text}</span>
            <small style="color: #888; margin-left: 10px; font-size: 12px;">
                ${task.createdAt}
            </small>
            <button class="delete-btn" onclick="deleteTask(${
              task.id
            })">✕</button>
        `;

    taskList.appendChild(li);
  });
}

// Переключение статуса задачи
function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
  updateTaskCount();
}

// Удаление задачи
function deleteTask(id) {
  if (confirm("Вы уверены, что хотите удалить эту задачу?")) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
    updateTaskCount();
  }
}

// Фильтрация задач
function filterTasks(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filters button").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
  renderTasks();
}

// Обновление счетчика задач
function updateTaskCount() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = total - completed;

  document.getElementById(
    "taskCount"
  ).textContent = `Всего: ${total} | Активные: ${active} | Завершенные: ${completed}`;
}

// Удаление завершенных задач
function clearCompleted() {
  if (confirm("Удалить все завершенные задачи?")) {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
    updateTaskCount();
  }
}

// Удаление всех задач
function clearAll() {
  if (confirm("Удалить все задачи?")) {
    tasks = tasks.filter(function (task) {
      return !task;
    });
    saveTasks();
    renderTasks();
    updateTaskCount();
  }
}

// Добавление задачи по нажатию Enter
document.getElementById("taskInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Привычный формат даты
function formatDate() {
  const date = new Date();
  var day = date.getDate();
  if (day < 10) {
    day = "0" + day;
  }
  var month = date.getMonth();
  if (month < 10) {
    month = "0" + month;
  }
  var year = date.getFullYear();
  var hour = date.getHours();
  if (hour < 10) {
    hour = "0" + hour;
  }
  var minute = date.getMinutes();
  if (minute < 10) {
    minute = "0" + minute;
  }
  var second = date.getSeconds();
  if (second < 10) {
    second = "0" + second;
  }
  const viewDate = `${day}.${month}.${year} ${hour}:${minute}:${second}`;
  return viewDate;
}
