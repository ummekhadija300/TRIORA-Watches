// ALL TRIORA PRODUCTS

const products = {

    "Classic Gold": {
        name: "Classic Gold",
        price: 12500,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600",
        description: "Experience timeless elegance with Classic Gold. A sophisticated men's watch designed for confidence, style and everyday luxury."
    },

    "Royal Silver": {
        name: "Royal Silver",
        price: 15000,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
        description: "Royal Silver combines premium craftsmanship with a modern design. Perfect for men who appreciate elegance and sophistication."
    },

    "Midnight Black": {
        name: "Midnight Black",
        price: 18500,
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600",
        description: "Bold, modern and powerful. Midnight Black is designed for men who want their style to make a statement."
    },

    "Golden Grace": {
        name: "Golden Grace",
        price: 11500,
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600",
        description: "Golden Grace brings beauty and elegance together. A graceful women's watch designed to make every moment special."
    },

    "Rose Elegance": {
        name: "Rose Elegance",
        price: 14500,
        image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600",
        description: "Discover the beauty of Rose Elegance. A luxurious timepiece that adds charm and sophistication to your personality."
    },

    "Diamond Classic": {
        name: "Diamond Classic",
        price: 16000,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
        description: "Diamond Classic represents timeless beauty and luxury. A classic design for women who love elegant accessories."
    }

};


// GET PRODUCT FROM URL

const params = new URLSearchParams(window.location.search);

const productName = params.get("name");

const product = products[productName];


// DISPLAY PRODUCT DETAILS

if (product) {

    document.getElementById("product-name").textContent = product.name;

    document.getElementById("product-price").textContent =
        "Rs. " + product.price.toLocaleString("en-PK");

    document.getElementById("product-image").src = product.image;

    document.getElementById("product-description").textContent =
        product.description;

} else {

    document.getElementById("product-name").textContent =
        "Product Not Found";

    document.getElementById("product-description").textContent =
        "Sorry! This product is not available.";

}


// ADD PRODUCT TO CART FUNCTION

function addProductToCart(selectedProduct) {

    let cart = JSON.parse(localStorage.getItem("trioraCart")) || [];

    const existingProduct = cart.find(
        item => item.name === selectedProduct.name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: selectedProduct.name,
            price: selectedProduct.price,
            quantity: 1
        });

    }

    localStorage.setItem("trioraCart", JSON.stringify(cart));

    alert(selectedProduct.name + " has been added to your cart!");

}


// MAIN ADD TO CART BUTTON

document.getElementById("detail-add-cart").addEventListener("click", function () {

    if (product) {
        addProductToCart(product);
    } else {
        alert("Product not found!");
    }

});


// RELATED WATCHES

const relatedContainer = document.getElementById(
    "related-products-container"
);

if (product && relatedContainer) {

    const relatedProducts = Object.values(products).filter(
        item => item.name !== product.name
    );

    // SHOW THREE RELATED PRODUCTS

    relatedProducts.slice(0, 3).forEach(item => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img src="${item.image}" alt="${item.name}">

            </div>

            <div class="product-info">

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <h4>Rs. ${item.price.toLocaleString("en-PK")}</h4>

                <a href="product.html?name=${encodeURIComponent(item.name)}"
                   class="details-btn">
                    VIEW DETAILS
                </a>

                <button class="add-cart related-add-cart">
                    ADD TO CART
                </button>

            </div>

        `;

        relatedContainer.appendChild(card);


        // RELATED PRODUCT ADD TO CART

        card.querySelector(".related-add-cart").addEventListener(
            "click",
            function () {
                addProductToCart(item);
            }
        );

    });

}
// TRIORA WISHLIST SYSTEM

let wishlist = JSON.parse(localStorage.getItem("trioraWishlist")) || [];

const wishlistButton = document.getElementById("wishlist-btn");


// CHECK IF PRODUCT IS ALREADY IN WISHLIST

function updateWishlistButton() {

    if (!product || !wishlistButton) return;

    const isFavourite = wishlist.some(
        item => item.name === product.name
    );

    if (isFavourite) {

        wishlistButton.innerHTML = "♥ ADDED TO WISHLIST";

    } else {

        wishlistButton.innerHTML = "♡ ADD TO WISHLIST";

    }

}


// WISHLIST BUTTON CLICK

if (wishlistButton) {

    updateWishlistButton();

    wishlistButton.addEventListener("click", function () {

        if (!product) return;

        const existingProduct = wishlist.find(
            item => item.name === product.name
        );

        if (existingProduct) {

            wishlist = wishlist.filter(
                item => item.name !== product.name
            );

            alert(product.name + " removed from Wishlist!");

        } else {

            wishlist.push({
                name: product.name,
                price: product.price,
                image: product.image
            });

            alert(product.name + " added to Wishlist!");

        }

        localStorage.setItem(
            "trioraWishlist",
            JSON.stringify(wishlist)
        );

        updateWishlistButton();

    });

}
