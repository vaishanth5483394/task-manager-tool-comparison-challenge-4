// Pair Version: the task data, derived view, event binding, and DOM rendering are intentionally separated.
const state = {
  activeFilter: "all",
  tasks: [
    { id: 1, title: "Read the repository structure", completed: true },
    { id: 2, title: "Build the matching task behavior", completed: false },
    { id: 3, title: "Write down concrete observations", completed: false }
  ]
};

const elements = {
  form: document.querySelector("#taskForm"),
  input: document.querySelector("#taskTitle"),
  filters: document.querySelector("#filters"),
  list: document.querySelector("#taskList"),
  listMeta: document.querySelector("#listMeta"),
  empty: document.querySelector("#emptyState"),
  statusNumber: document.querySelector("#statusNumber"),
  statusLabel: document.querySelector("#statusLabel"),
  meterFill: document.querySelector("#meterFill"),
  completionLabel: document.querySelector("#completionLabel"),
  template: document.querySelector("#taskRow")
};

function getFilteredTasks() {
  if (state.activeFilter === "active") return state.tasks.filter((task) => !task.completed);
  if (state.activeFilter === "completed") return state.tasks.filter((task) => task.completed);
  return state.tasks;
}

function updateSummary() {
  const activeCount = state.tasks.filter((task) => !task.completed).length;
  const completedCount = state.tasks.length - activeCount;
  const completionPercent = state.tasks.length === 0 ? 0 : Math.round((completedCount / state.tasks.length) * 100);
  elements.statusNumber.textContent = String(activeCount).padStart(2, "0");
  elements.statusLabel.textContent = `active entr${activeCount === 1 ? "y" : "ies"}`;
  elements.meterFill.style.width = `${completionPercent}%`;
  elements.completionLabel.textContent = `${completionPercent}% resolved`;
}

function renderTaskList() {
  const displayedTasks = getFilteredTasks();
  elements.list.replaceChildren();
  elements.empty.hidden = displayedTasks.length !== 0;
  displayedTasks.forEach((task, index) => {
    const row = elements.template.content.firstElementChild.cloneNode(true);
    row.classList.toggle("done", task.completed);
    row.querySelector(".row-number").textContent = String(index + 1).padStart(2, "0");
    row.querySelector(".task-text").textContent = task.title;
    const toggleButton = row.querySelector(".task-toggle");
    toggleButton.setAttribute("aria-label", task.completed ? "Mark task active" : "Mark task completed");
    toggleButton.addEventListener("click", () => toggleTask(task.id));
    row.querySelector(".remove").addEventListener("click", () => removeTask(task.id));
    elements.list.append(row);
  });
  elements.listMeta.textContent = `TASKS / ${String(displayedTasks.length).padStart(2, "0")}`;
}

function render() {
  renderTaskList();
  updateSummary();
}

function addTask(title) {
  state.tasks.unshift({ id: Date.now(), title, completed: false });
  state.activeFilter = "all";
  syncActiveFilter();
  render();
}

function toggleTask(taskId) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (task) task.completed = !task.completed;
  render();
}

function removeTask(taskId) {
  state.tasks = state.tasks.filter((task) => task.id !== taskId);
  render();
}

function syncActiveFilter() {
  elements.filters.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.activeFilter);
  });
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = elements.input.value.trim();
  if (!title) return;
  addTask(title);
  elements.input.value = "";
  elements.input.focus();
});

elements.filters.addEventListener("click", (event) => {
  const filterButton = event.target.closest("[data-filter]");
  if (!filterButton) return;
  state.activeFilter = filterButton.dataset.filter;
  syncActiveFilter();
  render();
});

document.querySelector("#today").textContent = new Intl.DateTimeFormat("en", { month: "short", day: "2-digit", year: "numeric" }).format(new Date()).toUpperCase();
render();

