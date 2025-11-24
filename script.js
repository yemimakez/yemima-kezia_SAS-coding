/* ===================== MENU MOBILE ===================== */
function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

/* ===================== CART SYSTEM ===================== */
let cart = [];
let cartOpen = false;

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    alert(name + " added to cart!");
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });

    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);
}

function toggleCart() {
    const cartBox = document.getElementById("cart");
    cartOpen = !cartOpen;

    cartBox.style.right = cartOpen ? "20px" : "-350px";
}
