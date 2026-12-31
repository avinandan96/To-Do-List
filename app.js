'use strict';

const STORAGE_KEY = 'taskflow_tasks_v1';
let tasks = loadTasks();
let currentFilter = 'all';

const form = document.getElementById('form');
const input = document.getElementById('text');
const list = document.getElementById('list');
const count = document.getElementById('count');
const totalLabel = document.getElementById('totalLabel');
const emptyState = document.getElementById('emptyState');
const progressFill = document.getElementById('progressFill');
const clearCompletedButton = document.getElementById('clearCompleted');
const toast = document.getElementById('toast');

function loadTasks() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(stored)) return [];
    return stored.filter(task =>
      task &&
      (typeof task.id === 'number' || typeof task.id === 'string') &&
      typeof task.text === 'string' &&
      typeof task.done === 'boolean'
    );
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    showToast('Could not save tasks in this browser.');
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function getVisibleTasks() {
  if (currentFilter === 'active') return tasks.filter(task => !task.done);
  if (currentFilter === 'done') return tasks.filter(task => task.done);
  return tasks;
}

function render() {
  list.replaceChildren();
  const visibleTasks = getVisibleTasks();

  visibleTasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task-item${task.done ? ' done' : ''}`;
    item.dataset.id = String(task.id);

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'task-check';
    toggle.dataset.action = 'toggle';
    toggle.setAttribute('aria-label', task.done ? 'Mark task active' : 'Mark task complete');
    toggle.setAttribute('aria-pressed', String(task.done));
    toggle.textContent = task.done ? '✓' : '';

    const label = document.createElement('span');
    label.className = 'task-text';
    label.textContent = task.text;

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'delete-button';
    del.dataset.action = 'delete';
    del.textContent = 'Delete';
    del.setAttribute('aria-label', `Delete task: ${task.text}`);

    item.append(toggle, label, del);
    list.append(item);
  });

  const remaining = tasks.filter(task => !task.done).length;
  const completed = tasks.length - remaining;
  count.textContent = String(remaining);
  totalLabel.textContent = `${tasks.length} total ${tasks.length === 1 ? 'task' : 'tasks'}`;
  progressFill.style.width = tasks.length ? `${(completed / tasks.length) * 100}%` : '0%';
  emptyState.hidden = visibleTasks.length !== 0;

  document.querySelectorAll('.filter-button').forEach(button => {
    const active = button.dataset.filter === currentFilter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  clearCompletedButton.disabled = completed === 0;
  clearCompletedButton.style.opacity = completed === 0 ? '.45' : '1';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    showToast('Please enter a task first.');
    input.focus();
    return;
  }

  tasks.push({ id: Date.now(), text, done: false });
  input.value = '';
  saveTasks();
  render();
  input.focus();
});

list.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const item = button.closest('li[data-id]');
  if (!item) return;

  const id = item.dataset.id;
  const task = tasks.find(entry => String(entry.id) === id);
  if (!task) return;

  if (button.dataset.action === 'toggle') {
    task.done = !task.done;
  } else if (button.dataset.action === 'delete') {
    tasks = tasks.filter(entry => String(entry.id) !== id);
    showToast('Task deleted.');
  }

  saveTasks();
  render();
});

document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener('click', () => {
  const before = tasks.length;
  tasks = tasks.filter(task => !task.done);
  if (tasks.length !== before) {
    saveTasks();
    render();
    showToast('Completed tasks cleared.');
  }
});

document.getElementById('todayDate').textContent =
  new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date());

render();
