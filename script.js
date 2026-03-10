document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".category-btn");
    const allMenuItems = document.querySelectorAll(".menu-item");
    const toggleBtn = document.getElementById("viewToggleBtn");

    const visibleCount = 8;
    let expanded = false;
    let currentFilter = "all";

    function updateMenuDisplay() {

        const filteredItems = [];

        allMenuItems.forEach(item => {
            const category = item.getAttribute("data-category");

            if (currentFilter === "all" || category === currentFilter) {
                filteredItems.push(item);
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });

        // View More / Less logic
        if (!expanded) {
            filteredItems.forEach((item, index) => {
                if (index >= visibleCount) {
                    item.style.display = "none";
                }
            });
        }

        // Toggle button show/hide condition
        if (filteredItems.length > visibleCount) {
            toggleBtn.style.display = "block";
            toggleBtn.textContent = expanded ? "View Less" : "View More";
        } else {
            toggleBtn.style.display = "none";
        }
    }

    // Category button click
    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            const filterValue = this.getAttribute("data-filter");

            // menu category buttons மட்டும் active change
            document.querySelectorAll(".categories .category-btn")
                .forEach(btn => btn.classList.remove("active"));

            const menuBtn = document.querySelector(
                `.categories .category-btn[data-filter="${filterValue}"]`
            );

            if (menuBtn) {
                menuBtn.classList.add("active");
            }

            currentFilter = filterValue;
            expanded = false;

            updateMenuDisplay();

            // scroll to menu
            const menuSection = document.getElementById("menu");
            if (menuSection) {
                menuSection.scrollIntoView({ behavior: "smooth" });
            }

            // close popup
            const popup = document.querySelector(".categories-popup");
            if (popup) popup.classList.remove("show");

        });

    });
    // View More / Less button
    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            expanded = !expanded;
            updateMenuDisplay();
        });
    }


    // ===============================
    // HERO POPUP CATEGORY SECTION
    // ===============================

    const orderBtn = document.querySelector(".order-btn");
    const categoriesPopup = document.querySelector(".categories-popup");
    const closeBtn = document.querySelector(".close-btn");

    if (orderBtn && categoriesPopup && closeBtn) {

        orderBtn.addEventListener("click", () => {
            categoriesPopup.classList.add("show");
        });

        closeBtn.addEventListener("click", () => {
            categoriesPopup.classList.remove("show");
        });

        categoriesPopup.addEventListener("click", (e) => {
            if (e.target === categoriesPopup) {
                categoriesPopup.classList.remove("show");
            }
        });
    }


    // ===============================
    // ADD TO CART FUNCTION
    // ===============================

    const addButtons = document.querySelectorAll(".add-to-cart-btn");

    addButtons.forEach(button => {

        button.addEventListener("click", function () {

            const name = this.dataset.name;
            const price = Number(this.dataset.price);
            const image = this.dataset.image;

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            const existingItem = cart.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            alert(name + " added to cart");

            updateCartCount();
        });

    });

    updateMenuDisplay();
    updateCartCount();
});


// ===============================
// CART COUNT UPDATE FUNCTION
// ===============================

function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (totalItems > 0) {
        cartCount.style.display = "inline-block";
        cartCount.textContent = totalItems;
    } else {
        cartCount.style.display = "none";
    }
}