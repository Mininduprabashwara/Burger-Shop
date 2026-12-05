
// ===============================
// BURGERX - APP.JS
// ===============================


// BURGER PRODUCTS

const burgers = [

    {
        id: 1,
        name: "Classic Burger",
        price: 1200,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },

    {
        id: 2,
        name: "Cheese Burger",
        price: 1500,
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600"
    },

    {
        id: 3,
        name: "Chicken Burger",
        price: 1350,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600"
    },

    {
        id: 4,
        name: "Double Burger",
        price: 1800,
        image: "https://static.vecteezy.com/system/resources/previews/053/194/448/non_2x/a-double-cheeseburger-with-lettuce-and-tomatoes-free-photo.jpg"
    },

    {
        id: 5,
        name: "BBQ Burger",
        price: 1650,
        image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600"
    },

    {
        id: 6,
        name: "Spicy Burger",
        price: 1550,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600"
    }

];


// LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("burgerCart")) || [];

let orders = JSON.parse(localStorage.getItem("burgerOrders")) || [];


// SAVE CART

function saveCart() {

    localStorage.setItem(
        "burgerCart",
        JSON.stringify(cart)
    );

}


// SAVE ORDERS

function saveOrders() {

    localStorage.setItem(
        "burgerOrders",
        JSON.stringify(orders)
    );

}


// DISPLAY BURGERS

function displayBurgers() {

    const menuContainer = document.getElementById("menuItems");

    if (!menuContainer) return;

    menuContainer.innerHTML = "";

    burgers.forEach(burger => {

        menuContainer.innerHTML += `

            <div class="menu-card">

                <img src="${burger.image}" alt="${burger.name}">

                <div class="menu-info">

                    <h3>${burger.name}</h3>

                    <p>Rs. ${burger.price.toLocaleString()}</p>

                    <button onclick="addToCart(${burger.id})">
                        Add to Cart
                    </button>

                </div>

            </div>

        `;

    });

}


// ADD TO CART

function addToCart(id) {

    const burger = burgers.find(item => item.id === id);

    if (!burger) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: burger.id,
            name: burger.name,
            price: burger.price,
            image: burger.image,
            quantity: 1

        });

    }

    saveCart();

    updateCart();

}


// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartCount || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;


    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>Rs. ${item.price.toLocaleString()}</p>

                    <p>Quantity: ${item.quantity}</p>

                    <button onclick="removeFromCart(${item.id})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty!</p>";

    }


    cartCount.innerText = count;

    cartTotal.innerText = "Rs. " + total.toLocaleString();

}


// REMOVE FROM CART

function removeFromCart(id) {

    const existingItem = cart.find(item => item.id === id);

    if (!existingItem) return;

    if (existingItem.quantity > 1) {

        existingItem.quantity--;

    } else {

        cart = cart.filter(item => item.id !== id);

    }

    saveCart();

    updateCart();

}


// OPEN CART

function openCart() {

    const cartPanel = document.getElementById("cartPanel");

    if (cartPanel) {

        cartPanel.classList.add("active");

    }

}


// CLOSE CART

function closeCart() {

    const cartPanel = document.getElementById("cartPanel");

    if (cartPanel) {

        cartPanel.classList.remove("active");

    }

}


// CHECKOUT / PLACE ORDER

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    const total = cart.reduce((sum, item) => {

        return sum + (item.price * item.quantity);

    }, 0);


    const confirmOrder = confirm(

        "Are you sure you want to place this order?\n\n" +
        "Total: Rs. " + total.toLocaleString()

    );


    if (!confirmOrder) return;


    const newOrder = {

        id: Date.now(),

        items: JSON.parse(JSON.stringify(cart)),

        total: total,

        date: new Date().toLocaleString(),

        status: "Order Placed"

    };


    orders.unshift(newOrder);

    saveOrders();


    // CLEAR CART

    cart = [];

    saveCart();

    updateCart();


    // DISPLAY ORDERS

    displayOrders();

    closeCart();


    alert("Your order has been placed successfully!");


    // SCROLL TO MY ORDERS

    const ordersSection = document.getElementById("orders");

    if (ordersSection) {

        ordersSection.scrollIntoView({

            behavior: "smooth"

        });

    }

}


// DISPLAY MY ORDERS

function displayOrders() {

    const ordersContainer = document.getElementById("ordersList");

    if (!ordersContainer) return;


    ordersContainer.innerHTML = "";


    if (orders.length === 0) {

        ordersContainer.innerHTML = `

            <p class="empty-orders">
                You haven't placed any orders yet.
            </p>

        `;

        return;

    }


    orders.forEach(order => {

        let itemsHTML = "";


        order.items.forEach(item => {

            itemsHTML += `

                <p>

                    ${item.name}
                    x ${item.quantity}

                    - Rs. ${(item.price * item.quantity).toLocaleString()}

                </p>

            `;

        });


        const isCancelled = order.status === "Cancelled";


        ordersContainer.innerHTML += `

            <div class="order-card">

                <div class="order-header">

                    <h3>Order #${order.id}</h3>

                    <span class="order-status ${isCancelled ? "cancelled" : "active"}">

                        ${order.status}

                    </span>

                </div>


                <div class="order-details">

                    ${itemsHTML}

                </div>


                <h4>

                    Total: Rs. ${order.total.toLocaleString()}

                </h4>


                <p class="order-date">

                    Date: ${order.date}

                </p>


                ${
                    !isCancelled

                    ?

                    `<button
                        class="cancel-order-btn"
                        onclick="cancelOrder(${order.id})">

                        Cancel Order

                    </button>`

                    :

                    `<p class="cancelled-message">
                        This order has been cancelled.
                    </p>`

                }

            </div>

        `;

    });

}


// CANCEL ORDER

function cancelOrder(id) {

    const order = orders.find(item => item.id === id);

    if (!order) {

        alert("Order not found!");

        return;

    }


    if (order.status === "Cancelled") {

        alert("This order is already cancelled!");

        return;

    }


    const confirmCancel = confirm(

        "Are you sure you want to cancel this order?"

    );


    if (!confirmCancel) return;


    order.status = "Cancelled";


    saveOrders();

    displayOrders();


    alert("Your order has been cancelled successfully!");

}


// MOBILE NAVIGATION

function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    if (navLinks) {

        navLinks.classList.toggle("active");

    }

}


// INITIALIZE WEBSITE

function initializeWebsite() {

    displayBurgers();

    updateCart();

    displayOrders();

}


// PAGE LOAD

document.addEventListener(
    "DOMContentLoaded",
    initializeWebsite
);
