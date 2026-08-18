// Vibe Version: central state and UI updates prioritize a fast, self-contained prototype.
const initialTasks = [
  { id: crypto.randomUUID(), title: "Sketch the project brief", completed: true },
  { id: crypto.randomUUID(), title: "Compare both task flows", completed: false },
  { id: crypto.randomUUID(), title: "Record the walkthrough", completed: false }
];

let tasks = [...initialTasks];
let filter = "all";

const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#taskList");
const empty = document.querySelector("#emptyState");
const count = document.querySelector("#taskCount");
const percent = document.querySelector("#completePercent");
const progressCopy = document.querySelector("#progressCopy");
const template = document.querySelector("#taskTemplate");

function visibleTasks() {
  return tasks.filter((task) => filter === "all" || (filter === "completed" ? task.completed : !task.completed));
}

function render() {
  const visible = visibleTasks();
  list.innerHTML = "";
  empty.hidden = visible.length > 0;
  visible.forEach((task) => {
    const row = template.content.firstElementChild.cloneNode(true);
    row.classList.toggle("done", task.completed);
    row.querySelector(".task-title").textContent = task.title;
    row.querySelector(".toggle").setAttribute("aria-label", task.completed ? "Mark task active" : "Mark task complete");
    row.querySelector(".toggle").addEventListener("click", () => {
      tasks = tasks.map((item) => item.id === task.id ? { ...item, completed: !item.completed } : item);
      render();
    });
    row.querySelector(".delete").addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      render();
    });
    list.append(row);
  });
  const completed = tasks.filter((task) => task.completed).length;
  const ratio = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  count.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
  percent.textContent = `${ratio}%`;
  progressCopy.textContent = tasks.length ? `${completed} of ${tasks.length} tasks resolved today.` : "Add a task to begin your list.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks = [{ id: crypto.randomUUID(), title, completed: false }, ...tasks];
  input.value = "";
  filter = "all";
  document.querySelectorAll("[data-filter]").forEach((button) => button.classList.toggle("active", button.dataset.filter === filter));
  render();
});

document.querySelector("#filterButtons").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  filter = button.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
  render();
});

render();

