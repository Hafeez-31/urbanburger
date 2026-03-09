let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = 0;
const DELIVERY_FEE = 30;

const cartTable = document.getElementById("cart-items");
const subtotalElement = document.getElementById("subtotal");
const grandTotalElement = document.getElementById("grand-total");
const deliveryElement = document.getElementById("delivery-fee");

// =======================
// RENDER CART
// =======================
function renderCart() {

    cartTable.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        subtotalElement.innerText = 0;
        deliveryElement.innerText = 0;
        grandTotalElement.innerText = 0;
        localStorage.removeItem("cart");
        updateCartCount();
        return;
    }

    cart.forEach((item, index) => {

        const total = item.price * item.quantity;
        subtotal += total;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td><img src="../${item.image}" width="70"></td>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <div class="qty-box">
                    <button onclick="decreaseQty(${index})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQty(${index})">+</button>
                </div>
            </td>
            <td>₹${total}</td>
            <td><span class="remove-btn" onclick="removeItem(${index})">×</span></td>
        `;

        cartTable.appendChild(row);
    });

    let finalSubtotal = subtotal - discount;

    subtotalElement.innerText = finalSubtotal;
    deliveryElement.innerText = DELIVERY_FEE;
    grandTotalElement.innerText = finalSubtotal + DELIVERY_FEE;

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// =======================
// INCREASE QUANTITY
// =======================
function increaseQty(index) {
    cart[index].quantity++;
    renderCart();
}

// =======================
// DECREASE QUANTITY
// =======================
function decreaseQty(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
        discount = 0;
    }

    renderCart();
}

// =======================
// REMOVE ITEM
// =======================
function removeItem(index) {
    cart.splice(index, 1);
    discount = 0;
    renderCart();
}

// =======================
// APPLY PROMO
// =======================
function applyPromo() {

    const code = document.getElementById("promo-input").value.trim();
    const message = document.getElementById("promo-message");

    let subtotal = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    if (cart.length === 0) {
        message.style.color = "red";
        message.innerText = "Cart is empty!";
        return;
    }

    if (code === "BURGER10") {
        discount = subtotal * 0.10;
        message.style.color = "green";
        message.innerText = "10% Discount Applied!";
    } else {
        discount = 0;
        message.style.color = "red";
        message.innerText = "Invalid Promo Code!";
    }

    renderCart();
}

// =======================
// CHECKOUT VALIDATION
// =======================
function goToCheckout() {

    const message = document.getElementById("checkout-message");

    if (cart.length === 0) {

        if (message) {
            message.innerText = "Please select the item";
            message.style.color = "red";

            setTimeout(() => {
                message.innerText = "";
            }, 3000);
        }

        return;
    }

    if (message) {
        message.innerText = "";
    }

    window.location.href = "./Checkout/checkout.html";
}

// =======================
// UPDATE CART COUNT
// =======================
function updateCartCount() {

    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    const totalItems = cartData.reduce((sum, item) =>
        sum + item.quantity, 0
    );

    if (totalItems > 0) {
        cartCount.style.display = "inline-block";
        cartCount.textContent = totalItems;
    } else {
        cartCount.style.display = "none";
    }
}

// =======================
// INITIAL LOAD
// =======================
renderCart();
updateCartCount();