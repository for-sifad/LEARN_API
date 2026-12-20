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

const addNumberToLS = () => {
    const number = Math.ceil(Math.random() * 100);
    localStorage.setItem('number', number);
};

const setObjectToLS = () => {
    const customer = { name: 'rohim', age: 44 };
    const customerStr = JSON.stringify(customer);
    localStorage.setItem('customer', customerStr)
};

const setArrToLS = () => {
    const products = ['bottle', 'flaks', 'tiffin box'];
    const productsStr = JSON.stringify(products);
    localStorage.setItem('products', productsStr)
};

const getArrToLS = () => {
    const products = localStorage.getItem('products');
    const productsObj = JSON.parse(products);
    console.log('get arr from ls:', productsObj, typeof productsObj);
};

const getObjToLS = () => {
    const customer = localStorage.getItem('customer');
    const customerObj = JSON.parse(customer);
    console.log('get obj from ls:', customerObj, typeof customerObj);
};

const getNumberFromLS = () => {
    const number = localStorage.getItem('number');
    console.log('from saved local storage', number, typeof number)
};

