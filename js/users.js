const loadUsers = () => {
    const url = 'https://jsonplaceholder.typicode.com/users';

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayUser(data))
};

const displayUser = (users) => {
    const parent = document.getElementById('users-container');
    parent.innerHTML = '';

    users.forEach(user => {
        const div = document.createElement('div');

        div.innerHTML = `
       <div class="user-card">

        <div class="card-top">
            <div class="avatar">
                ${user.name.split(" ").map(word => word[0]).join("")}
            </div>
            <span class="user-id">#${user.id}</span>
        </div>

        <h3>${user.name}</h3>
        <p class="username">@${user.username}</p>

        <div class="details">
            <p>✉ ${user.email}</p>
            <p>☎ ${user.phone}</p>
            <p>🌐 ${user.website}</p>
            <p>📍 ${user.address.street}, ${user.address.suite}</p>
            <p>🏙 ${user.address.city}, ${user.address.zipcode}</p>
            <p>🏢 ${user.company.name}</p>
            <p>💼 ${user.company.catchPhrase}</p>
        </div>

        <button>View Details ↗</button>

    </div>`;

    parent.appendChild(div);
    });
};

loadUsers();