import { saveTasks, loadTasks } from "./modules/storage.js";

import { renderTaskList } from "./modules/render.js";

import { validateTaskInput } from "./modules/validation.js";

let tasks = loadTasks();

const taskForm = document.getElementById("task-form");

const taskInput = document.getElementById("task-input");

const taskList = document.getElementById("task-list");

const taskCount = document.getElementById("task-count");

const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

function createTask(text) {

  return {
    id: Date.now(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };
}

function updateTaskCounter() {
  taskCount.textContent = tasks.length;
}

function getFilteredTasks() {

  if (currentFilter === "active") {
    return tasks.filter(task => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter(task => task.completed);
  }

  return tasks;
}

function refreshUI() {
  renderTaskList(taskList, getFilteredTasks());
  updateTaskCounter();
}

refreshUI();

taskForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const text = taskInput.value;

  if (!validateTaskInput(text)) return;

  const newTask = createTask(text);

  tasks.push(newTask);

  saveTasks(tasks);

  refreshUI();

  taskInput.value = "";
});

taskList.addEventListener("click", (e) => {

  const taskElement = e.target.closest(".task");

  if (!taskElement) return;

  const taskId = Number(taskElement.dataset.id);

  const taskIndex = tasks.findIndex(task => task.id === taskId);

  // Delete Task
  if (e.target.classList.contains("delete-btn")) {

    const confirmDelete = confirm("Delete this task?");

    if (confirmDelete) {
      tasks.splice(taskIndex, 1);

      saveTasks(tasks);

      refreshUI();
    }
  }

  // Toggle Complete
  if (e.target.type === "checkbox") {

    tasks[taskIndex].completed = e.target.checked;

    saveTasks(tasks);

    refreshUI();
  }

  // Edit Task
  if (e.target.classList.contains("edit-btn")) {

    const updatedText = prompt(
      "Edit Task",
      tasks[taskIndex].text
    );

    if (updatedText && validateTaskInput(updatedText)) {

      tasks[taskIndex].text = updatedText;

      saveTasks(tasks);

      refreshUI();
    }
  }
});

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    refreshUI();
  });
});