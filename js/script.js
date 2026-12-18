const loadPosts = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts'

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayPosts(data))
};

const displayPosts = (posts => {
    posts.forEach(post => {
        const parent = document.getElementById('posts-container');

        const li = document.createElement('li');
        li.innerText = post.title;

        parent.appendChild(li);
    });
});