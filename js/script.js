const loadPosts = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts'

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayPosts(data))
};

const displayPosts = (posts => {
    const parent = document.getElementById('posts-container');
    parent.innerHTML = ''

    posts.forEach(post => {
        const div = document.createElement('div');
        div.innerHTML = `
        <div class="card">
            <h2 class="id">${post.id}</h2>
            <h3 class="title">${post.title}</h2>
                <h5 class="description">${post.body}</h5>
        </div>
        `;

        parent.appendChild(div);
    });
});

loadPosts();