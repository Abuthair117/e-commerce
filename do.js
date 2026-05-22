const products = [
    { name: "Smartphone", price: 15000, image: "https://via.placeholder.com/150?text=Phone" },
    { name: "Smartwatch", price: 3500, image: "https://via.placeholder.com/150?text=Watch" },
    { name: "Wireless Headphones", price: 2500, image: "https://via.placeholder.com/150?text=Headphones" },
    { name: "Laptop Charger", price: 1500, image: "https://via.placeholder.com/150?text=Charger" },
    { name: "RGB Keyboard", price: 4500, image: "https://via.placeholder.com/150?text=Keyboard" },
    { name: "Bluetooth Speaker", price: 2000, image: "https://via.placeholder.com/150?text=Speaker" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadProducts() {
    const list = document.getElementById("product-list");

    products.forEach((p, index) => {
        list.innerHTML += `
            <div class="card">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${index})">Add to Cart</button>
            </div>
        `;
    });

    updateBadge();
}

function addToCart(index) {
    const p = products[index];

    const found = cart.find(item => item.name === p.name);

    if (found) {
        found.qty++;
    } else {
        cart.push({ name: p.name, price: p.price, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateBadge();
}

function updateBadge() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-badge").innerText = `Go to Cart (${totalQty})`;
}

loadProducts();