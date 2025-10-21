const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const counter = document.getElementById('counter');
const clearCompleted = document.getElementById('clear-completed');

let tasks = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = input.value.trim();
  if (!taskText) return;

  const task = { id: Date.now(), text: taskText, completed: false };
  tasks.push(task);
  input.value = '';
  renderTasks();
});

list.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = parseInt(li.dataset.id);

  // Delete
  if (e.target.classList.contains('delete-btn')) {
    tasks = tasks.filter(t => t.id !== id);
  } 
  // Toggle completed
  else if (e.target.classList.contains('task-text')) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  }

  renderTasks();
});

clearCompleted.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.completed);
  renderTasks();
});

function renderTasks() {
  list.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = task.id;

    li.innerHTML = `
      <div class="todo-left">
        <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
      </div>
      <div class="btns">
        <button class="delete-btn">X</button>
      </div>
    `;
    list.appendChild(li);
  });

  counter.textContent = `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`;
}
