let cart = [];

// ADD
function addToCart(name, price) {
    const item = cart.find(i => i.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    updateCart();
}

// UPDATE UI
function updateCart() {
    const cartList = document.getElementById("cartItems");
    const totalEl = document.getElementById("total");

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        const li = document.createElement("li");

        li.innerHTML = `
            ${item.name} 
            <div>
                <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                ${item.qty}
                <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                <span class="remove-btn" onclick="removeItem(${index})">❌</span>
            </div>
        `;

        cartList.appendChild(li);
    });

    totalEl.innerText = total;
}

// INCREASE / DECREASE
function changeQty(index, change) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully! 🎉");
    cart = [];
    updateCart();
}