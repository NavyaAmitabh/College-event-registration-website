// Array of food items available on the menu with prices in Rupees
const menuItems = [
    { id: 1, name: "Burger", price: 149.00 },
    { id: 2, name: "Pizza", price: 299.00 },
    { id: 3, name: "Pasta", price: 199.00 },
    { id: 4, name: "French Fries", price: 99.00 },
    { id: 5, name: "Soda", price: 49.00 }
];

let cart = [];

const menuList = document.getElementById("menu-list");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");
const checkoutMsg = document.getElementById("checkout-msg");

// Render the menu items on the page
function renderMenu() {
    menuList.innerHTML = "";
    menuItems.forEach(item => {
        const div = document.createElement("div");
        div.className = "menu-item";
        div.innerHTML = `${item.name} - ₹${item.price.toFixed(2)} <button onclick="addToCart(${item.id})">Add to Cart</button>`;
        menuList.appendChild(div);
    });
}

// Add item to cart or increase quantity if it already exists
function addToCart(id) {
    checkoutMsg.textContent = "";
    const product = menuItems.find(item => item.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
}

// Change item quantity (+1 or -1)
function changeQuantity(id, delta) {
    const cartItem = cart.find(item => item.id === id);
    if (cartItem) {
        cartItem.quantity += delta;
        if (cartItem.quantity <= 0) {
            removeFromCart(id);
        } else {
            renderCart();
        }
    }
}

// Remove item completely from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

// Render the cart and calculate total
function renderCart() {
    cartList.innerHTML = "";
    if (cart.length === 0) {
        cartList.innerHTML = "<li>Your cart is empty.</li>";
        cartTotal.textContent = "0.00";
        return;
    }

    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const li = document.createElement("li");
        li.innerHTML = `${item.name} - ₹${item.price.toFixed(2)} x ${item.quantity} = ₹${itemTotal.toFixed(2)} ` +
                       `<button onclick="changeQuantity(${item.id}, 1)">+</button>` +
                       `<button onclick="changeQuantity(${item.id}, -1)">-</button>` +
                       `<button onclick="removeFromCart(${item.id})">Remove</button>`;
        cartList.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2);
}

// Handle checkout process
function checkout() {
    if (cart.length === 0) {
        checkoutMsg.textContent = "Your cart is empty!";
        checkoutMsg.style.color = "red";
        return;
    }
    checkoutMsg.textContent = "Order placed successfully! Thank you.";
    checkoutMsg.style.color = "green";
    cart = [];
    renderCart();
}

// Initial page render
renderMenu();
renderCart();