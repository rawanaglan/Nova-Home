// ============================================================
// NOVA HOME - MAIN JAVASCRIPT
// ============================================================


// ============================================================
// PRODUCT DATA
// ============================================================

const productData = {

    luna: {
        name: "Luna Sofa",
        category: "Living Room",
        price: 64586.28,
        image: "images/products/luna-sofa.png",
        video: "images/products/videos/Luna-vid.mp4",
        description:
            "A timeless statement sofa designed to bring comfort, elegance, and warmth into your living space."
    },

    oslo: {
        name: "Oslo Bed",
        category: "Bedroom",
        price: 44748,
        image: "images/products/oslo-bed.png",
        video: "images/products/videos/oslo-vid.mp4",
        description:
            "A modern bed with a clean silhouette and a comfortable design made for calm, restful spaces."
    },

    aria: {
        name: "Aria Dining Table",
        category: "Dining",
        price: 39900,
        image: "images/products/Aria-Dining-Table.png",
        video: "images/products/videos/Aria vid.mp4",
        description:
            "A refined dining table designed to make everyday meals and special gatherings feel effortless."
    },

    nova: {
        name: "Nova Desk",
        category: "Office",
        price: 30000,
        image: "images/products/Nova Desk.png",
        video: "images/products/videos/Nova-vid.mp4",
        description:
            "A sleek and functional desk designed for focused work while keeping your space beautifully organized."
    }

};


// ============================================================
// SHOPPING CART
// ============================================================

let cart = JSON.parse(localStorage.getItem("novaCart")) || [];


// ============================================================
// SAVE CART
// ============================================================

function saveCart() {

    localStorage.setItem(
        "novaCart",
        JSON.stringify(cart)
    );

}


// ============================================================
// CART COUNT
// ============================================================

function updateCartCount() {

    const cartCount =
        document.getElementById("cartCount");

    if (!cartCount) {
        return;
    }

    const totalItems = cart.reduce(
        (total, product) =>
            total + product.quantity,
        0
    );

    cartCount.textContent = totalItems;

}


// ============================================================
// ADD TO CART
// ============================================================

function addToCart(product, quantity = 1) {

    if (!product) {
        return;
    }

    const existingProduct = cart.find(
        item => item.name === product.name
    );


    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({
            ...product,
            quantity: quantity
        });

    }


    saveCart();

    updateCartCount();

}


// ============================================================
// SHOP ELEMENTS
// ============================================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const products =
    document.querySelectorAll(".shop-product-card");

const sortSelect =
    document.getElementById("sort");

const productGrid =
    document.getElementById("productGrid");


// ============================================================
// SAVE ORIGINAL PRODUCT ORDER
// ============================================================

products.forEach((product, index) => {

    product.dataset.originalOrder = index;

});


// ============================================================
// CATEGORY FILTERS
// ============================================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        const category =
            button.dataset.category;


        products.forEach(product => {

            const productCategory =
                product.dataset.category;


            if (
                category === "all" ||
                productCategory === category
            ) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

});


// ============================================================
// SHOP SORTING
// ============================================================

if (sortSelect && productGrid) {

    sortSelect.addEventListener("change", () => {

        const productCards =
            Array.from(
                productGrid.querySelectorAll(
                    ".shop-product-card"
                )
            );


        const sortValue =
            sortSelect.value;


        if (sortValue === "low") {

            productCards.sort((a, b) => {

                return (
                    Number(a.dataset.price) -
                    Number(b.dataset.price)
                );

            });

        }

        else if (sortValue === "high") {

            productCards.sort((a, b) => {

                return (
                    Number(b.dataset.price) -
                    Number(a.dataset.price)
                );

            });

        }

        else {

            productCards.sort((a, b) => {

                return (
                    Number(a.dataset.originalOrder) -
                    Number(b.dataset.originalOrder)
                );

            });

        }


        productCards.forEach(card => {

            productGrid.appendChild(card);

        });

    });

}


// ============================================================
// ADD TO CART BUTTONS
// ============================================================

const addCartButtons =
    document.querySelectorAll(".add-cart-btn");


addCartButtons.forEach(button => {

    button.addEventListener("click", event => {

        event.stopPropagation();


        const card =
            button.closest(".shop-product-card");


        if (!card) {
            return;
        }


        const productId =
            card.dataset.product;


        const product =
            productData[productId];


        if (!product) {

            console.error(
                "Product not found:",
                productId
            );

            return;

        }


        addToCart(product);


        alert(
            `${product.name} added to your cart!`
        );

    });

});


// ============================================================
// PRODUCT VIDEO HOVER
// ============================================================

products.forEach(card => {

    const video =
        card.querySelector(".product-video");


    if (!video) {
        return;
    }


    card.addEventListener("mouseenter", () => {

        video.currentTime = 0;


        const playPromise =
            video.play();


        if (playPromise !== undefined) {

            playPromise.catch(() => {
                // Browser blocked autoplay.
            });

        }

    });


    card.addEventListener("mouseleave", () => {

        video.pause();

        video.currentTime = 0;

    });

});


// ============================================================
// PRODUCT VIDEO MODAL ELEMENTS
// ============================================================

const videoModal =
    document.getElementById("videoModal");

const modalVideo =
    document.getElementById("modalVideo");

const modalVideoTitle =
    document.getElementById("modalVideoTitle");

const closeVideoModal =
    document.getElementById("closeVideoModal");

const videoModalOverlay =
    document.querySelector(".video-modal-overlay");


// ============================================================
// OPEN VIDEO MODAL
// ============================================================

function openVideoModal(product) {

    if (
        !videoModal ||
        !modalVideo ||
        !product
    ) {
        return;
    }


    modalVideo.src =
        product.video;


    modalVideo.currentTime = 0;


    if (modalVideoTitle) {

        modalVideoTitle.textContent =
            product.name;

    }


    videoModal.classList.add("active");


    document.body.style.overflow =
        "hidden";


    const playPromise =
        modalVideo.play();


    if (playPromise !== undefined) {

        playPromise.catch(() => {
            // User can press play manually.
        });

    }

}


// ============================================================
// CLOSE VIDEO MODAL
// ============================================================

function closeVideoModalFunction() {

    if (
        !videoModal ||
        !modalVideo
    ) {
        return;
    }


    modalVideo.pause();


    modalVideo.currentTime = 0;


    modalVideo.removeAttribute("src");


    modalVideo.load();


    videoModal.classList.remove("active");


    document.body.style.overflow = "";

}


// ============================================================
// VIDEO CLICK → OPEN MODAL
// ============================================================

products.forEach(card => {

    const video =
        card.querySelector(".product-video");


    if (!video) {
        return;
    }


    video.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            const productId =
                card.dataset.product;


            const product =
                productData[productId];


            if (!product) {
                return;
            }


            openVideoModal(product);

        }
    );

});


// ============================================================
// CLOSE VIDEO MODAL - BUTTON
// ============================================================

if (closeVideoModal) {

    closeVideoModal.addEventListener(
        "click",
        closeVideoModalFunction
    );

}


// ============================================================
// CLOSE VIDEO MODAL - OVERLAY
// ============================================================

if (videoModalOverlay) {

    videoModalOverlay.addEventListener(
        "click",
        event => {

            // Only close when clicking
            // the dark background itself.

            if (
                event.target ===
                videoModalOverlay
            ) {

                closeVideoModalFunction();

            }

        }
    );

}


// ============================================================
// CLOSE VIDEO MODAL - ESCAPE
// ============================================================

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            videoModal &&
            videoModal.classList.contains("active")
        ) {

            closeVideoModalFunction();

        }

    }
);


// ============================================================
// PRODUCT CARD → PRODUCT PAGE
// ============================================================

products.forEach(card => {

    card.addEventListener(
        "click",
        event => {

            // Don't open product page
            // when clicking Add to Cart.

            if (
                event.target.closest(".add-cart-btn")
            ) {

                return;

            }


            // Don't open product page
            // when clicking the video.

            if (
                event.target.closest(".product-video")
            ) {

                return;

            }


            const productId =
                card.dataset.product;


            if (!productId) {
                return;
            }


            window.location.href =
                `product.html?product=${productId}`;

        }
    );

});


// ============================================================
// CART PAGE
// ============================================================

const cartItemsContainer =
    document.getElementById("cartItems");


if (cartItemsContainer) {

    renderCart();

}


// ============================================================
// RENDER CART
// ============================================================

function renderCart() {

    if (!cartItemsContainer) {
        return;
    }


    cartItemsContainer.innerHTML = "";


    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `

            <div class="empty-cart">

                <h2>
                    Your cart is empty
                </h2>

                <p>
                    Looks like you haven't added
                    anything yet.
                </p>

                <a
                    href="shop.html"
                    class="collection-button"
                >
                    Start Shopping
                </a>

            </div>

        `;


        updateCartTotal();

        return;

    }


    cart.forEach((product, index) => {

        const item =
            document.createElement("div");


        item.className =
            "cart-item";


        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="cart-item-image"
            >


            <div class="cart-item-info">

                <p>
                    ${product.category}
                </p>

                <h3>
                    ${product.name}
                </h3>

                <div class="cart-item-price">
                    ${product.price.toLocaleString("en-EG")} EGP
                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})"
                >
                    Remove
                </button>

            </div>


            <div class="cart-item-actions">

                <button
                    class="quantity-btn"
                    onclick="changeQuantity(${index}, -1)"
                >
                    −
                </button>

                <span class="quantity">
                    ${product.quantity}
                </span>

                <button
                    class="quantity-btn"
                    onclick="changeQuantity(${index}, 1)"
                >
                    +
                </button>

            </div>

        `;


        cartItemsContainer.appendChild(item);

    });


    updateCartTotal();

}


// ============================================================
// CART - CHANGE QUANTITY
// ============================================================

function changeQuantity(index, amount) {

    if (!cart[index]) {
        return;
    }


    cart[index].quantity += amount;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart();

    updateCartCount();

    renderCart();

}


// ============================================================
// CART - REMOVE PRODUCT
// ============================================================

function removeFromCart(index) {

    if (!cart[index]) {
        return;
    }


    cart.splice(index, 1);


    saveCart();

    updateCartCount();

    renderCart();

}


// ============================================================
// CART - TOTAL
// ============================================================

function updateCartTotal() {

    const subtotalElement =
        document.getElementById(
            "cartSubtotal"
        );


    const totalElement =
        document.getElementById(
            "cartTotal"
        );


    if (
        !subtotalElement ||
        !totalElement
    ) {

        return;

    }


    const subtotal =
        cart.reduce(
            (total, product) =>
                total +
                product.price *
                product.quantity,
            0
        );


    const formattedTotal =
        subtotal.toLocaleString("en-EG") +
        " EGP";


    subtotalElement.textContent =
        formattedTotal;


    totalElement.textContent =
        formattedTotal;

}


// ============================================================
// PRODUCT PAGE
// ============================================================

const productImage =
    document.getElementById(
        "productImage"
    );

const productName =
    document.getElementById(
        "productName"
    );

const productCategory =
    document.getElementById(
        "productCategory"
    );

const productPrice =
    document.getElementById(
        "productPrice"
    );

const productDescription =
    document.getElementById(
        "productDescription"
    );


let currentProduct = null;

let selectedQuantity = 1;


if (
    productImage &&
    productName
) {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const productId =
        params.get("product");


    currentProduct =
        productData[productId];


    if (currentProduct) {

        document.title =
            `${currentProduct.name} | Nova Home`;


        productImage.src =
            currentProduct.image;


        productImage.alt =
            currentProduct.name;


        if (productCategory) {

            productCategory.textContent =
                currentProduct.category;

        }


        productName.textContent =
            currentProduct.name;


        if (productPrice) {

            productPrice.textContent =
                currentProduct.price.toLocaleString(
                    "en-EG"
                ) + " EGP";

        }


        if (productDescription) {

            productDescription.textContent =
                currentProduct.description;

        }

    }

}


// ============================================================
// PRODUCT PAGE - QUANTITY
// ============================================================

const decreaseQuantity =
    document.getElementById(
        "decreaseQuantity"
    );

const increaseQuantity =
    document.getElementById(
        "increaseQuantity"
    );

const productQuantity =
    document.getElementById(
        "productQuantity"
    );


if (
    decreaseQuantity &&
    increaseQuantity &&
    productQuantity
) {

    decreaseQuantity.addEventListener(
        "click",
        () => {

            if (selectedQuantity > 1) {

                selectedQuantity--;


                productQuantity.textContent =
                    selectedQuantity;

            }

        }
    );


    increaseQuantity.addEventListener(
        "click",
        () => {

            selectedQuantity++;


            productQuantity.textContent =
                selectedQuantity;

        }
    );

}


// ============================================================
// PRODUCT PAGE - ADD TO CART
// ============================================================

const productAddCart =
    document.getElementById(
        "productAddCart"
    );


if (productAddCart) {

    productAddCart.addEventListener(
        "click",
        () => {

            if (!currentProduct) {

                alert(
                    "Product could not be found."
                );

                return;

            }


            addToCart(
                currentProduct,
                selectedQuantity
            );


            alert(
                `${selectedQuantity} × ${currentProduct.name} added to your cart!`
            );

        }
    );

}


// ============================================================
// CHECKOUT PAGE
// ============================================================

const checkoutItems =
    document.getElementById(
        "checkoutItems"
    );


if (checkoutItems) {

    renderCheckout();

}


// ============================================================
// RENDER CHECKOUT
// ============================================================

function renderCheckout() {

    if (!checkoutItems) {
        return;
    }


    checkoutItems.innerHTML = "";


    if (cart.length === 0) {

        checkoutItems.innerHTML = `

            <p class="empty-checkout">
                Your cart is empty.
            </p>

        `;


        updateCheckoutTotal();

        return;

    }


    cart.forEach(product => {

        const item =
            document.createElement("div");


        item.className =
            "checkout-item";


        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="checkout-item-image"
            >


            <div class="checkout-item-info">

                <h3>
                    ${product.name}
                </h3>

                <p>
                    ${product.category}
                    × ${product.quantity}
                </p>

                <div class="checkout-item-price">
                    ${
                        (
                            product.price *
                            product.quantity
                        ).toLocaleString("en-EG")
                    } EGP
                </div>

            </div>

        `;


        checkoutItems.appendChild(item);

    });


    updateCheckoutTotal();

}


// ============================================================
// CHECKOUT - TOTAL
// ============================================================

function updateCheckoutTotal() {

    const subtotalElement =
        document.getElementById(
            "checkoutSubtotal"
        );


    const deliveryElement =
        document.getElementById(
            "checkoutDelivery"
        );


    const totalElement =
        document.getElementById(
            "checkoutTotal"
        );


    if (
        !subtotalElement ||
        !deliveryElement ||
        !totalElement
    ) {

        return;

    }


    const subtotal =
        cart.reduce(
            (total, product) =>
                total +
                product.price *
                product.quantity,
            0
        );


    const delivery = 0;


    const total =
        subtotal + delivery;


    subtotalElement.textContent =
        subtotal.toLocaleString(
            "en-EG"
        ) + " EGP";


    deliveryElement.textContent =
        delivery === 0
            ? "FREE"
            : delivery.toLocaleString(
                "en-EG"
            ) + " EGP";


    totalElement.textContent =
        total.toLocaleString(
            "en-EG"
        ) + " EGP";

}


// ============================================================
// CHECKOUT - PAYMENT METHOD
// ============================================================

const paymentOptions =
    document.querySelectorAll(
        'input[name="payment"]'
    );


const cardFields =
    document.getElementById(
        "cardFields"
    );


if (
    paymentOptions.length &&
    cardFields
) {

    paymentOptions.forEach(option => {

        option.addEventListener(
            "change",
            () => {

                if (
                    option.value === "card" &&
                    option.checked
                ) {

                    cardFields.style.display =
                        "block";

                }

                else if (
                    option.value === "cash" &&
                    option.checked
                ) {

                    cardFields.style.display =
                        "none";

                }

            }
        );

    });

}


// ============================================================
// CHECKOUT - PLACE ORDER
// ============================================================

const placeOrderBtn =
    document.getElementById(
        "placeOrderBtn"
    );


if (placeOrderBtn) {

    placeOrderBtn.addEventListener(
        "click",
        () => {

            const firstName =
                document
                    .getElementById("firstName")
                    ?.value
                    .trim();


            const lastName =
                document
                    .getElementById("lastName")
                    ?.value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    ?.value
                    .trim();


            const phone =
                document
                    .getElementById("phone")
                    ?.value
                    .trim();


            const governorate =
                document
                    .getElementById("governorate")
                    ?.value;


            const address =
                document
                    .getElementById("address")
                    ?.value
                    .trim();


            if (
                !firstName ||
                !lastName ||
                !email ||
                !phone ||
                !governorate ||
                !address
            ) {

                alert(
                    "Please complete all delivery information."
                );

                return;

            }


            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;

            }


            const orderNumber =
                "NH-" +
                Math.floor(
                    100000 +
                    Math.random() * 900000
                );


            localStorage.setItem(
                "novaOrderNumber",
                orderNumber
            );


            // Clear cart

            cart = [];


            saveCart();


            updateCartCount();


            // Go to confirmation page

            window.location.href =
                "order-confirmation.html";

        }
    );

}


// ============================================================
// ORDER CONFIRMATION
// ============================================================

const orderNumberElement =
    document.getElementById(
        "orderNumber"
    );


if (orderNumberElement) {

    const savedOrderNumber =
        localStorage.getItem(
            "novaOrderNumber"
        );


    if (savedOrderNumber) {

        orderNumberElement.textContent =
            "#" + savedOrderNumber;

    }

}


// ============================================================
// INITIAL CART COUNT
// ============================================================

updateCartCount();