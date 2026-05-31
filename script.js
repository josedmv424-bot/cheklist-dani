const taskInput = document.getElementById('task-input');
const taskTime = document.getElementById('task-time');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Mostrar fecha actual
document.getElementById('current-date').innerText = new Date().toLocaleDateString();

addBtn.addEventListener('click', () => {
    const text = taskInput.value;
    const time = taskTime.value;

    if (text === "") return;

    createTask(text, time);
    taskInput.value = "";
    taskTime.value = "";
});

function createTask(text, time) {
    const li = document.createElement('li');
    li.classList.add('task-item');

    li.innerHTML = `
        <input type="checkbox" class="checkbox">
        <div class="task-info">
            <span>${text}</span>
            ${time ? `<span class="time-tag">⏰ ${time}</span>` : ''}
        </div>
        <button class="delete-btn" style="background:none; color:red; font-size:12px;">✖</button>
    `;

    // Evento para tachar
    const cb = li.querySelector('.checkbox');
    cb.addEventListener('change', () => {
        li.classList.toggle('completed');
    });

    // Evento para borrar
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    taskList.appendChild(li);
}