// ==========================================
// Food Express App
// ==========================================

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================================
// Save Cart
// ==========================================

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

}

// ==========================================
// Update Cart Badge
// ==========================================

function updateCartCount() {

    const badge = document.getElementById("cartCount");

    if (!badge) return;

    let count = 0;

    cart.forEach(item => {

        count += item.quantity;

    });

    badge.innerText = count;

}

// ==========================================
// Add To Cart
// ==========================================

function addToCart(name, price, image) {

    const item = cart.find(food => food.name === name);

    if (item) {

        item.quantity++;

    } else {

        cart.push({

            name: name,

            price: price,

            image: image,

            quantity: 1

        });

    }

    saveCart();

    alert(name + " added to cart!");

}

// ==========================================
// Load Cart Page
// ==========================================

function loadCart() {

    const container = document.getElementById("cartItems");

    const summary = document.getElementById("summary");

    if (!container || !summary) return;

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML = `

            <div class="text-center py-5">

                <h2>Your Cart is Empty 🛒</h2>

                <p class="text-muted">

                    Add some delicious food first.

                </p>

                <a href="customer.html"

                   class="btn btn-primary">

                   Browse Food

                </a>

            </div>

        `;

        summary.innerHTML = "";

        return;

    }

    let subtotal = 0;

    cart.forEach((item, index) => {

        subtotal += item.price * item.quantity;

        container.innerHTML += `

        <div class="card shadow-sm mb-4">

            <div class="row g-0">

                <div class="col-md-4">

                    <img src="${item.image}"

                    class="img-fluid cart-img rounded-start">

                </div>

                <div class="col-md-8">

                    <div class="card-body">

                        <h4>${item.name}</h4>

                        <h5 class="text-primary">

                            ₹${item.price}

                        </h5>

                        <div class="d-flex align-items-center mt-3">

                            <button

                            class="btn btn-outline-secondary"

                            onclick="decreaseQty(${index})">

                            -

                            </button>

                            <span class="mx-3 fs-5">

                                ${item.quantity}

                            </span>

                            <button

                            class="btn btn-outline-secondary"

                            onclick="increaseQty(${index})">

                            +

                            </button>

                        </div>

                        <button

                        class="btn btn-danger mt-3"

                        onclick="removeItem(${index})">

                        Remove

                        </button>

                    </div>

                </div>

            </div>

        </div>

        `;

    });

    const delivery = 40;

    const gst = Math.round(subtotal * 0.05);

    const total = subtotal + delivery + gst;

    summary.innerHTML = `

        <div class="d-flex justify-content-between">

            <span>Subtotal</span>

            <span>₹${subtotal}</span>

        </div>

        <div class="d-flex justify-content-between">

            <span>Delivery</span>

            <span>₹${delivery}</span>

        </div>

        <div class="d-flex justify-content-between">

            <span>GST</span>

            <span>₹${gst}</span>

        </div>

        <hr>

        <div class="d-flex justify-content-between">

            <h4>Total</h4>

            <h4 class="text-primary">

                ₹${total}

            </h4>

        </div>

        <button

        class="btn btn-success btn-lg w-100 mt-4"

        onclick="placeOrder()">

        Place Order

        </button>

    `;

}

// ==========================================
// Increase Quantity
// ==========================================

function increaseQty(index) {

    cart[index].quantity++;

    saveCart();

    loadCart();

}

// ==========================================
// Decrease Quantity
// ==========================================

function decreaseQty(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    }

    saveCart();

    loadCart();

}

// ==========================================
// Remove Item
// ==========================================

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    loadCart();

}

// ==========================================
// Place Order
// ==========================================

function placeOrder() {

    if (cart.length === 0) {

        alert("Cart is Empty!");

        return;

    }

    alert("🎉 Order Placed Successfully!");

    cart = [];

    localStorage.removeItem("cart");

    saveCart();

    window.location.href = "customer.html";

}

// ==========================================
// Delivery Page
// ==========================================

function acceptOrder() {

    alert("Order Accepted Successfully!");

}

// ==========================================
// Auto Load
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

    loadCart();

});