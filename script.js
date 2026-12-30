// =================================
// TRIORA WATCHES - COMPLETE SCRIPT
// =================================


// =================================
// CART SYSTEM
// =================================

let cart = JSON.parse(localStorage.getItem("trioraCart")) || [];


// CREATE CART BUTTON

const headerIcons = document.querySelector(".header-icons");

if (headerIcons) {

    headerIcons.innerHTML = `
        <button class="cart-button" id="openCart">
            🛒 CART (<span id="cartCount">0</span>)
        </button>
    `;

}


// CREATE CART PANEL

const cartPanel = document.createElement("div");

cartPanel.className = "cart-panel";

cartPanel.innerHTML = `

    <div class="cart-header">

        <h2>YOUR CART</h2>

        <button id="closeCart">✕</button>

    </div>

    <div id="cartItems"></div>

    <div class="cart-footer">

        <h3>Total: Rs. <span id="cartTotal">0</span></h3>

        <button id="clearCart">CLEAR CART</button>

        <button id="checkoutBtn">
            PROCEED TO CHECKOUT
        </button>

    </div>

    <div id="checkoutForm" class="checkout-form">

        <h2>CHECKOUT DETAILS</h2>

        <input
            type="text"
            id="customerName"
            placeholder="Your Full Name"
        >

        <input
            type="tel"
            id="customerPhone"
            placeholder="Your Phone Number"
        >

        <textarea
            id="customerAddress"
            placeholder="Your Complete Delivery Address"
        ></textarea>

        <button id="placeOrder">
            PLACE ORDER
        </button>

    </div>

`;

document.body.appendChild(cartPanel);


// =================================
// ADD PRODUCTS TO CART
// =================================

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function() {

        const name = this.dataset.name;

        const price = Number(this.dataset.price);

        const existingProduct = cart.find(
            item => item.name === name
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        saveCart();

        alert(name + " added to your cart!");

    });

});


// =================================
// SAVE CART
// =================================

function saveCart() {

    localStorage.setItem(
        "trioraCart",
        JSON.stringify(cart)
    );

    updateCart();

}


// =================================
// UPDATE CART
// =================================

function updateCart() {

    const cartCount = document.getElementById("cartCount");

    const cartItems = document.getElementById("cartItems");

    const cartTotal = document.getElementById("cartTotal");

    let totalQuantity = 0;

    let totalPrice = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        totalQuantity += item.quantity;

        totalPrice += item.price * item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>${item.name}</h3>

                    <p>Rs. ${item.price.toLocaleString()}</p>

                    <div class="quantity-controls">

                        <button onclick="decreaseQuantity(${index})">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="increaseQuantity(${index})">
                            +
                        </button>

                    </div>

                </div>

                <button onclick="removeProduct(${index})">
                    REMOVE
                </button>

            </div>

        `;

    });

    cartCount.innerText = totalQuantity;

    cartTotal.innerText = totalPrice.toLocaleString();

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty!</p>";

    }

}


// =================================
// INCREASE QUANTITY
// =================================

function increaseQuantity(index) {

    cart[index].quantity++;

    saveCart();

}


// =================================
// DECREASE QUANTITY
// =================================

function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

}


// =================================
// REMOVE PRODUCT
// =================================

function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();

}


// =================================
// OPEN CART
// =================================

document.getElementById("openCart").addEventListener("click", function() {

    cartPanel.classList.add("active");

});


// =================================
// CLOSE CART
// =================================

document.getElementById("closeCart").addEventListener("click", function() {

    cartPanel.classList.remove("active");

});


// =================================
// CLEAR CART
// =================================

document.getElementById("clearCart").addEventListener("click", function() {

    cart = [];

    saveCart();

});


// =================================
// OPEN CHECKOUT
// =================================

document.getElementById("checkoutBtn").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    document.getElementById("checkoutForm").classList.add("show");

});


// =================================
// PLACE ORDER ON WHATSAPP
// =================================

document.getElementById("placeOrder").addEventListener("click", function() {

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const address = document.getElementById("customerAddress").value.trim();

    if (name === "" || phone === "" || address === "") {

        alert("Please fill in all your details!");

        return;

    }

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let message = "NEW ORDER - TRIORA WATCHES\n\n";

    message += "Customer Name: " + name + "\n";

    message += "Customer Phone: " + phone + "\n";

    message += "Delivery Address: " + address + "\n\n";

    message += "ORDER DETAILS:\n";

    let total = 0;

    cart.forEach(item => {

        message += item.name + " x " + item.quantity;

        message += " = Rs. " + (item.price * item.quantity) + "\n";

        total += item.price * item.quantity;

    });

    message += "\nTOTAL: Rs. " + total.toLocaleString();

    const whatsappURL =
        "https://wa.me/923365122800?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


// INITIAL CART UPDATE

updateCart();


// =================================
// PRODUCT SEARCH FUNCTIONALITY
// =================================

const searchInput = document.getElementById("product-search");

const searchButton = document.getElementById("search-btn");


function searchProducts() {

    const searchValue = searchInput.value.trim().toLowerCase();

    const productCards = document.querySelectorAll(".product-card");

    let found = false;

    productCards.forEach(function(card) {

        const productName = card.querySelector("h3").textContent.toLowerCase();

        if (searchValue === "") {

            card.style.display = "";

        }

        else if (productName.includes(searchValue)) {

            card.style.display = "";

            found = true;

        }

        else {

            card.style.display = "none";

        }

    });


    if (searchValue !== "" && found) {

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    }

    else if (searchValue !== "" && !found) {

        alert("Sorry! No watch found. Please try another name.");

    }

}


if (searchButton && searchInput) {

    searchButton.addEventListener("click", searchProducts);

    searchInput.addEventListener("keypress", function(event) {

        if (event.key === "Enter") {

            searchProducts();

        }

    });

}


// =================================
// PRODUCT SORTING FUNCTIONALITY
// =================================

const sortSelect = document.getElementById("sort-products");

if (sortSelect) {

    const categories = document.querySelectorAll(".product-category");


    // SAVE ORIGINAL WATCH ORDER

    const originalOrder = new Map();

    categories.forEach(function(category) {

        const container = category.querySelector(".product-container");

        originalOrder.set(
            container,
            Array.from(container.querySelectorAll(".product-card"))
        );

    });


    // SORT PRODUCTS

    sortSelect.addEventListener("change", function() {

        const sortValue = sortSelect.value;

        categories.forEach(function(category) {

            const container = category.querySelector(".product-container");

            // Always start from original order

            let cards = [...originalOrder.get(container)];


            // LOW TO HIGH

            if (sortValue === "low-high") {

                cards.sort(function(a, b) {

                    return Number(a.querySelector(".add-cart").dataset.price) -
                           Number(b.querySelector(".add-cart").dataset.price);

                });

            }


            // HIGH TO LOW

            else if (sortValue === "high-low") {

                cards.sort(function(a, b) {

                    return Number(b.querySelector(".add-cart").dataset.price) -
                           Number(a.querySelector(".add-cart").dataset.price);

                });

            }


            // DEFAULT = ORIGINAL ORDER

            cards.forEach(function(card) {

                container.appendChild(card);

            });

        });

    });

}


// =================================
// CUSTOM LUXURY SORT DROPDOWN
// =================================

const sortToggle = document.getElementById("sort-toggle");

const sortOptions = document.getElementById("sort-options");


if (sortToggle && sortOptions && sortSelect) {


    // OPEN DROPDOWN

    sortToggle.addEventListener("click", function() {

        sortOptions.classList.toggle("show");

    });


    // SELECT SORTING OPTION

    sortOptions.querySelectorAll("div").forEach(function(option) {

        option.addEventListener("click", function() {

            const value = option.dataset.value;

            sortSelect.value = value;

            // Trigger sorting

            sortSelect.dispatchEvent(new Event("change"));


            // Update button text

            sortToggle.innerHTML =
                option.textContent + ' <span>⌄</span>';


            // CLOSE DROPDOWN

            sortOptions.classList.remove("show");

        });

    });


    // CLOSE WHEN CLICKING OUTSIDE

    document.addEventListener("click", function(event) {

        if (!event.target.closest(".custom-sort")) {

            sortOptions.classList.remove("show");

        }

    });

}