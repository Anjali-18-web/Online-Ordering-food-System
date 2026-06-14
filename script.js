let cart = [];
let total = 0;

function addToCart(item, price) {
    cart.push({ item, price });

    total += price;

    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((food, index) => {
        cartItems.innerHTML += `
            <li>
                ${food.item} - ₹${food.price}
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </li>
        `;
    });

    document.getElementById("total").textContent = total;
}

function removeItem(index) {
    total -= cart[index].price;

    cart.splice(index, 1);

    displayCart();
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully!\nTotal Amount: ₹" + total);

    cart = [];
    total = 0;

    displayCart();
}