const loadCommnets = () => {
    const url = 'https://jsonplaceholder.typicode.com/comments'

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayComments(data))
};

const displayComments = (comments) => {
    const parent = document.getElementById('comments-container');
    parent.innerHTML = '';

    comments.forEach(comment => {
        const div = document.createElement('div');

        div.innerHTML = `
           <div class="card">
            <div class="left-card">
                <h3>${comment.id}. ${comment.name}</h3>
                <h3>${comment.email}</h3>
            </div>
            <p>${comment.body}</p>
        </div>
        `;

        parent.appendChild(div)
    });
};

loadCommnets();