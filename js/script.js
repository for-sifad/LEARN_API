const loadPosts = () => {
const url = 'https://jsonplaceholder.typicode.com/posts'

fetch(url)
.then((res) => res.json())
.then((data) => displayPosts(data))
};

const displayPosts = (posts => {
  posts.forEach(post => {
    console.log(post);
  });
});