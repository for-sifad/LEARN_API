const loadTodos = () => {
    const url = 'https://jsonplaceholder.typicode.com/todos';

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayTodos(data))
};

const displayTodos = (todos) => {
    const parent = document.getElementById('todos-container');
    parent.innerHTML = '';

    todos.forEach(todo => {
        const div = document.createElement('div');

        div.innerHTML = `
        <div class="todo-card">

        <div class="card-top">
            <span class="todo-id">#${todo.id}</span>
            <span class="user-id">User ${todo.userId}</span>
        </div>

        <h3>${todo.title}</h3>

        <div class="todo-status">
            <span>Completed:</span>
            <span>${todo.completed? 'yes' : 'no'}</span>
        </div>

        <button>View Details ↗</button>

    </div>`;

        parent.appendChild(div);
    });
};

loadTodos();