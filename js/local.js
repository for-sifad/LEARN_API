localStorage.setItem('goals', 7);
localStorage.setItem('me', 'Sifad')
localStorage.setItem('players', ['Jabbar', 'Asan sole', 'Messy']);
localStorage.setItem('person', { name: 'Shiraj', age: 44 })

// run this : node --localstorage-file=storage.txt js/local.js
console.log(localStorage.getItem('goals'));
console.log(localStorage.getItem('me'));
console.log(localStorage.getItem('players'));

console.log(localStorage);
localStorage.removeItem('me');

console.log(localStorage);
localStorage.clear();
console.log('All removes:', localStorage); // cheak browser application tab


