let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
    const list = document.getElementById("cart-list");
    const totalSpan = document.getElementById("cart-total");

    if (cart.length === 0) {
        list.innerHTML = "<p>Your cart is empty.</p>";
        totalSpan.innerText = "₹0";
        return;
    }

    let html = "";
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        html += `
            <div class="cart-item">
                <span>${item.name} (x${item.qty})</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    });

    list.innerHTML = html;
    totalSpan.innerText = "₹" + total;
}

function placeOrder() {
    const address = document.getElementById("address").value.trim();

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    if (!address) {
        alert("Enter address!");
        return;
    }

    alert("Order placed successfully!\nDelivery to: " + address);

    localStorage.removeItem("cart");
    window.location.href = "index.html";
}

renderCart();