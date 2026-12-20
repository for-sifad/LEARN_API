const handleProducts = () => {
    const productInput = document.getElementById('product');
    const quantityInput = document.getElementById('quantity');

    const product = productInput.value;
    const quantity = quantityInput.value;

    displayProducts(product, quantity);
    addProductToCard(product, quantity)

    product = '';
    quantity = '';
};

const getCart = () => {
    const cart = {};
    return cart;
};

const addProductToCard = (product, quantity) => {
    const cart = getCart();
    cart[product] = quantity;
    console.log('cart', cart);
};

const displayProducts = (product, quantity) => {
    const li = document.createElement('li');
    li.innerText = `${product} : ${quantity}`;

    const container = document.getElementById('products-container');
    container.appendChild(li);
};