
// =====================================
// BURGERX - BURGER SHOP
// =====================================


// Burger Products

const burgers = [

    {
        id: 1,
        name: "Classic Burger",
        description: "Juicy beef patty with fresh vegetables.",
        price: 1200,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },

    {
        id: 2,
        name: "Cheese Burger",
        description: "Delicious burger with melted cheese.",
        price: 1500,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600"
    },

    {
        id: 3,
        name: "Chicken Burger",
        description: "Crispy chicken with special sauce.",
        price: 1300,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600"
    },

    {
        id: 4,
        name: "Double Burger",
        description: "Double beef, double taste!",
        price: 2000,
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600"
    },

    {
        id: 5,
        name: "Spicy Burger",
        description: "Hot and spicy burger with fresh sauce.",
        price: 1600,
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600"
    },

    {
        id: 6,
        name: "Special Burger",
        description: "Our special recipe made with love.",
        price: 2500,
        image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600"
    }

];


// =====================================
// LOCAL STORAGE
// =====================================

// Get saved cart

let cart = JSON.parse(localStorage.getItem("burgerCart")) || [];


// Get saved orders

let orders = JSON.parse(localStorage.getItem("burgerOrders")) || [];


// Save cart

function saveCart() {

    localStorage.setItem(
        "burgerCart",
        JSON.stringify(cart)
    );

}


// Save orders

function saveOrders() {

    localStorage.setItem(
        "burgerOrders",
        JSON.stringify(orders)
    );

}


// =====================================
// DISPLAY BURGERS
// =====================================

function displayBurgers() {

    const burgerContainer =
        document.getElementById("burgerContainer");

    burgerContainer.innerHTML = "";

    burgers.forEach(burger => {

        burgerContainer.innerHTML += `

            <div class="burger-card">

                <img src="${burger.image}" alt="${burger.name}">

                <h3>${burger.name}</h3>

                <p>${burger.description}</p>

                <div class="price">
                    Rs. ${burger.price.toLocaleString()}
                </div>

                <button
                    class="add-btn"
                    onclick="addToCart(${burger.id})">

                    ADD TO CART +

                </button>

            </div>

        `;

    });

}


// =====================================
// ADD TO CART
// =====================================

function addToCart(id) {

    const burger = burgers.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...burger,

            quantity: 1

        });

    }

    saveCart();

    updateCart();

    alert(burger.name + " added to cart!");

}


// =====================================
// UPDATE CART
// =====================================

function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");

    let total = 0;

    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty!
            </p>
        `;

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h4>${item.name}</h4>

                    <p>
                        Rs. ${item.price.toLocaleString()}
                    </p>

                    <p>
                        Quantity: ${item.quantity}
                    </p>

                </div>

                <button onclick="removeItem(${item.id})">

                    Remove

                </button>

            </div>

        `;

    });

    cartCount.innerText = count;

    cartTotal.innerText = total.toLocaleString();

}


// =====================================
// REMOVE CART ITEM
// =====================================

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

    updateCart();

}


// =====================================
// TOGGLE CART
// =====================================

function toggleCart() {

    document.getElementById("cartPanel")
        .classList.toggle("active");

}


// =====================================
// MOBILE NAVIGATION
// =====================================

function toggleMenu() {

    document.getElementById("navLinks")
        .classList.toggle("active");

}


// =====================================
// CHECKOUT / PLACE ORDER
// =====================================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    // Calculate total

    const total = cart.reduce((sum, item) => {

        return sum + (item.price * item.quantity);

    }, 0);


    // Confirm Order

    const confirmOrder = confirm(

        "Confirm your order?\n\n" +

        "Total: Rs. " + total.toLocaleString()

    );


    if (!confirmOrder) {

        return;

    }


    // Create new order

    const order = {

        id: Date.now(),

        items: cart.map(item => ({ ...item })),

        total: total,

        date: new Date().toLocaleString(),

        status: "Order Placed"

    };


    // Save order

    orders.unshift(order);

    saveOrders();


    // Clear cart

    cart = [];

    saveCart();

    updateCart();


    // Close cart panel

    document.getElementById("cartPanel")
        .classList.remove("active");


    // Display updated orders

    displayOrders();


    // Scroll to My Orders

    document.getElementById("orders")
        .scrollIntoView({

            behavior: "smooth"

        });


    alert("Your order has been placed successfully! 🍔");

}


// =====================================
// DISPLAY MY ORDERS
// =====================================

function displayOrders() {

    const orderList =
        document.getElementById("orderList");

    orderList.innerHTML = "";


    // Check orders

    if (orders.length === 0) {

        orderList.innerHTML = `

            <p class="empty-cart">

                No orders yet!

            </p>

        `;

        return;

    }


    // Display all orders

    orders.forEach(order => {

        let itemsHTML = "";

        order.items.forEach(item => {

            itemsHTML += `

                <p>

                    ${item.name}

                    × ${item.quantity}

                    = Rs. ${(item.price * item.quantity).toLocaleString()}

                </p>

            `;

        });


        orderList.innerHTML += `

            <div class="order-card">

                <h3>

                    Order #${order.id}

                </h3>

                <p>

                    Date: ${order.date}

                </p>

                <h4>Ordered Items:</h4>

                ${itemsHTML}

                <p class="order-total">

                    Total: Rs. ${order.total.toLocaleString()}

                </p>

                <p class="order-status">

                    Status: ${order.status}

                </p>

            </div>

        `;

    });

}


// =====================================
// INITIALIZE WEBSITE
// =====================================

function initializeWebsite() {

    displayBurgers();

    updateCart();

    displayOrders();

}


// Run Website

initializeWebsite();
