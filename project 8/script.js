// Bookstore data array
const books = [
    { id: 1, title: "JavaScript Basics", author: "John Doe", category: "Programming", price: 499.00 },
    { id: 2, title: "Advanced Python", author: "Jane Smith", category: "Programming", price: 650.00 },
    { id: 3, title: "The Mystery Novel", author: "A. Conan", category: "Fiction", price: 299.00 },
    { id: 4, title: "Cosmos & Stars", author: "Carl S.", category: "Science", price: 550.00 },
    { id: 5, title: "HTML & CSS Guide", author: "Mark Lee", category: "Programming", price: 399.00 }
];

let cart = [];

// Initial render
window.onload = function() {
    renderBooks(books);
    renderCart();
};

function renderBooks(booksToRender) {
    const bookList = document.getElementById("book-list");
    bookList.innerHTML = "";

    if (booksToRender.length === 0) {
        bookList.innerHTML = "<tr><td colspan='5'>No books found matching your criteria.</td></tr>";
        return;
    }

    booksToRender.forEach(book => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><b>${book.title}</b></td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td>₹${book.price.toFixed(2)}</td>
            <td><button type="button" onclick="addToCart(${book.id})">Add to Cart</button></td>
        `;
        bookList.appendChild(tr);
    });
}

function filterBooks() {
    const searchTerm = document.getElementById("search-input").value.toLowerCase();
    const selectedCategory = document.getElementById("category-select").value;

    const filtered = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) || book.author.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    renderBooks(filtered);
}

function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    const cartItem = cart.find(item => item.id === bookId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...book, quantity: 1 });
    }

    renderCart();
    document.getElementById("checkout-msg").textContent = "";
}

function changeQuantity(bookId, delta) {
    const cartItem = cart.find(item => item.id === bookId);
    if (cartItem) {
        cartItem.quantity += delta;
        if (cartItem.quantity <= 0) {
            removeFromCart(bookId);
        } else {
            renderCart();
        }
    }
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    renderCart();
}

function renderCart() {
    const cartList = document.getElementById("cart-list");
    const cartTotal = document.getElementById("cart-total");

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
        li.innerHTML = `<b>${item.title}</b> - ₹${item.price.toFixed(2)} x ${item.quantity} = ₹${itemTotal.toFixed(2)} ` +
                       `<button type="button" onclick="changeQuantity(${item.id}, 1)">+</button>` +
                       `<button type="button" onclick="changeQuantity(${item.id}, -1)">-</button>` +
                       `<button type="button" onclick="removeFromCart(${item.id})">Remove</button>`;
        cartList.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2);
}

function checkoutCart() {
    const checkoutMsg = document.getElementById("checkout-msg");
    if (cart.length === 0) {
        checkoutMsg.textContent = "Your cart is empty!";
        checkoutMsg.style.color = "red";
        return;
    }

    checkoutMsg.textContent = "Order placed successfully! Thank you for shopping.";
    checkoutMsg.style.color = "green";
    cart = [];
    renderCart();
}