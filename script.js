const STORAGE_KEY = "todo-items-v1";
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");
const filterButtons = document.querySelectorAll(".filter-button");
const clearCompletedButton = document.getElementById("clear-completed");

let todos = [];
let currentFilter = "all";

function loadTodos() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    todos = data ? JSON.parse(data) : [];
  } catch (error) {
    todos = [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function getFilteredTodos() {
  if (currentFilter === "active") {
    return todos.filter((item) => !item.completed);
  }
  if (currentFilter === "completed") {
    return todos.filter((item) => item.completed);
  }
  return todos;
}

function updateCount() {
  const remaining = todos.filter((item) => !item.completed).length;
  todoCount.textContent = `${remaining} 件のタスクが残っています`;
}

function renderTodos() {
  todoList.innerHTML = "";
  const list = getFilteredTodos();

  if (list.length === 0) {
    todoList.innerHTML = `<li class="todo-item"><p class="todo-item-text">タスクがありません。入力して追加してください。</p></li>`;
    updateCount();
    return;
  }

  list.forEach((todo) => {
    const listItem = document.createElement("li");
    listItem.className = `todo-item${todo.completed ? " completed" : ""}`;
    listItem.innerHTML = `
      <label>
        <input type="checkbox" data-id="${todo.id}" ${todo.completed ? "checked" : ""} />
        <span class="todo-item-text">${escapeHtml(todo.text)}</span>
      </label>
      <button type="button" class="delete-button" aria-label="削除">×</button>
    `;

    const checkbox = listItem.querySelector("input[type='checkbox']");
    const deleteButton = listItem.querySelector(".delete-button");

    checkbox.addEventListener("change", () => toggleComplete(todo.id));
    deleteButton.addEventListener("click", () => removeTodo(todo.id));

    todoList.appendChild(listItem);
  });

  updateCount();
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function addTodo(text) {
  const trimmed = text.trim();
  if (trimmed === "") {
    return;
  }

  todos.unshift({
    id: Date.now().toString(),
    text: trimmed,
    completed: false,
  });

  saveTodos();
  renderTodos();
}

function toggleComplete(id) {
  todos = todos.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item
  );
  saveTodos();
  renderTodos();
}

function removeTodo(id) {
  todos = todos.filter((item) => item.id !== id);
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter((item) => !item.completed);
  saveTodos();
  renderTodos();
}

function setFilter(filter) {
  currentFilter = filter;
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  renderTodos();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

clearCompletedButton.addEventListener("click", clearCompleted);

loadTodos();
renderTodos();
