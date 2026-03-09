const order = JSON.parse(localStorage.getItem("order"));
const container = document.getElementById("order-container");

function renderOrder() {
    if (!order) {
        container.innerHTML = "<h2>No orders found</h2>";
        return;
    }

    let itemsHTML = "";
    order.items.forEach(item => {
        itemsHTML += `
            <div class="order-item">
                <img src="../${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Price: ₹${item.price}</p>
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="customer-details">
            <h2>Customer Details</h2>
            <p><strong>Name:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
            <p><strong>Email:</strong> ${order.customer.email}</p>
            <p><strong>Address:</strong> ${order.customer.address}, 
                ${order.customer.city}, 
                ${order.customer.state} - ${order.customer.zip},
                ${order.customer.country}
            </p>
            <p><strong>Order Date:</strong> ${order.date}</p>
        </div>
        <div class="ordered-items">
            <h2>Ordered Items</h2>
            ${itemsHTML}
        </div>
        <div class="price-summary">
            <p>Subtotal: ₹${order.subtotal}</p>
            <p>Delivery Fee: ₹${order.deliveryFee}</p>
            <h3>Total: ₹${order.total}</h3>
            <button id="delete-order-btn" class="delete-btn">Delete Order</button>
        </div>
    `;

    // Delete order immediately without alert
    document.getElementById("delete-order-btn").addEventListener("click", () => {
        localStorage.removeItem("order");
        container.innerHTML = "<h2>No orders found</h2>"; // show empty state
    });
}

// Initial render
renderOrder();