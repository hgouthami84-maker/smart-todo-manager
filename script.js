// ===== Smart To-Do & Productivity Manager =====

// ---- State ----
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// ---- DOM References ----
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskDesc = document.getElementById('taskDesc');
const taskPriority = document.getElementById('taskPriority');
const taskDueDate = document.getElementById('taskDueDate');
const taskList = document.getElementById('taskList');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const darkModeToggle = document.getElementById('darkModeToggle');
const filterButtons = document.querySelectorAll('.filter-btn');

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  loadDarkModePreference();
  renderTasks();
  checkDueDateReminders();
});

// ---- Add Task ----
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    title: taskTitle.value.trim(),
    description: taskDesc.value.trim(),
    priority: taskPriority.value,
    dueDate: taskDueDate.value,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskForm.reset();
  taskPriority.value = 'medium';
});

// ---- Save to localStorage ----
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ---- Render Tasks ----
function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = filterTasks(tasks, currentFilter);

  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<p style="opacity:0.6;">No tasks to show.</p>';
  }

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    const overdue = isOverdue(task);
    li.className = `task-item ${task.priority} ${task.completed ? 'completed' : ''} ${overdue ? 'overdue' : ''}`;

    li.innerHTML = `
      <div class="task-main">
        <p class="task-title">${escapeHTML(task.title)}</p>
        ${task.description ? `<p class="task-desc">${escapeHTML(task.description)}</p>` : ''}
        <p class="task-meta">
          Priority: ${capitalize(task.priority)} | Due: ${formatDate(task.dueDate)}
          ${overdue && !task.completed ? ' | <strong>Overdue!</strong>' : ''}
        </p>
      </div>
      <div class="task-actions">
        <button onclick="toggleComplete(${task.id})">${task.completed ? 'Undo' : 'Done'}</button>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateProgress();
}

// ---- Filtering ----
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

function filterTasks(taskArray, filter) {
  switch (filter) {
    case 'pending':
      return taskArray.filter(t => !t.completed);
    case 'completed':
      return taskArray.filter(t => t.completed);
    case 'high':
      return taskArray.filter(t => t.priority === 'high');
    case 'overdue':
      return taskArray.filter(t => isOverdue(t) && !t.completed);
    default:
      return taskArray;
  }
}

// ---- Toggle Complete ----
function toggleComplete(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  renderTasks();
}

// ---- Delete Task ----
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// ---- Progress Tracking ----
function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${completed} of ${total} tasks completed (${percent}%)`;
}

// ---- Due Date Reminders ----
function isOverdue(task) {
  if (!task.dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate);
  return due < today && !task.completed;
}

function checkDueDateReminders() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueSoon = tasks.filter(t => {
    if (t.completed || !t.dueDate) return false;
    const due = new Date(t.dueDate);
    const diffDays = (due - today) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= 1; // due today or tomorrow
  });

  if (dueSoon.length > 0) {
    const names = dueSoon.map(t => t.title).join(', ');
    alert(`Reminder: You have ${dueSoon.length} task(s) due soon: ${names}`);
  }
}

// ---- Dark Mode ----
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('darkMode', isDark);
  darkModeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
});

function loadDarkModePreference() {
  const isDark = localStorage.getItem('darkMode') === 'true';
  if (isDark) {
    document.body.classList.add('dark');
    darkModeToggle.textContent = '☀️ Light Mode';
  }
}

// ---- Helpers ----
function formatDate(dateStr) {
  if (!dateStr) return 'No date';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString(undefined, options);
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}