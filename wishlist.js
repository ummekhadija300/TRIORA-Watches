// TRIORA WISHLIST SYSTEM

let wishlist = JSON.parse(localStorage.getItem("trioraWishlist")) || [];

const wishlistContainer = document.getElementById("wishlist-container");

const emptyMessage = document.getElementById("empty-wishlist");


// DISPLAY WISHLIST PRODUCTS

function displayWishlist() {

    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {

        emptyMessage.style.display = "block";

        return;

    }

    emptyMessage.style.display = "none";


    wishlist.forEach((product, index) => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img src="${product.image}" alt="${product.name}">

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <h4>Rs. ${product.price.toLocaleString("en-PK")}</h4>

                <a href="product.html?name=${encodeURIComponent(product.name)}"
                   class="details-btn">
                    VIEW DETAILS
                </a>

                <button class="add-cart">
                    ADD TO CART
                </button>

                <button class="remove-wishlist">
                    ♥ REMOVE
                </button>

            </div>

        `;


        // ADD TO CART

        card.querySelector(".add-cart").addEventListener("click", function () {

            let cart = JSON.parse(localStorage.getItem("trioraCart")) || [];

            const existingProduct = cart.find(
                item => item.name === product.name
            );

            if (existingProduct) {

                existingProduct.quantity++;

            } else {

                cart.push({

                    name: product.name,
                    price: product.price,
                    quantity: 1

                });

            }

            localStorage.setItem("trioraCart", JSON.stringify(cart));

            alert(product.name + " added to cart!");

        });


        // REMOVE FROM WISHLIST

        card.querySelector(".remove-wishlist").addEventListener("click", function () {

            wishlist.splice(index, 1);

            localStorage.setItem(
                "trioraWishlist",
                JSON.stringify(wishlist)
            );

            displayWishlist();

        });


        wishlistContainer.appendChild(card);

    });

}


// INITIAL DISPLAY

displayWishlist();