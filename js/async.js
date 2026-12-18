const synchronization = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    console.log('I am first!');

    const json = await res.json();
    console.log(json);

    console.log('I am third!');
};

synchronization();