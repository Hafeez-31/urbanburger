const DELIVERY_FEE = 30;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let subtotal = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
);

let deliveryFee = cart.length > 0 ? DELIVERY_FEE : 0;
let total = subtotal + deliveryFee;

document.getElementById("subtotal").innerText = subtotal;
document.getElementById("delivery-fee").innerText = deliveryFee;
document.getElementById("total").innerText = total;

const form = document.getElementById("checkoutForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    // Get customer details
    const formData = new FormData(form);

    const customer = {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        address: formData.get("address"),
        city: formData.get("city"),
        state: formData.get("state"),
        zip: formData.get("zip"),
        country: formData.get("country")
    };

    const order = {
        items: cart,
        customer: customer,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: total,
        date: new Date().toLocaleString()
    };

    alert("Order Placed Successfully!");


    localStorage.setItem("order", JSON.stringify(order));
    localStorage.removeItem("cart");

    window.location.href = "../../Orders/orders.html";
});