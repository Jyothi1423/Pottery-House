// Initialize Cart from LocalStorage
let cart = JSON.parse(localStorage.getItem('potteryCart')) || [];

// Function to Toggle Cart Drawer
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    drawer.classList.toggle('open');
    overlay.classList.toggle('active');
}

// Function to Add Item to Cart
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    saveAndRefresh();
    
    // Automatically open drawer when adding
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    drawer.classList.add('open');
    overlay.classList.add('active');
}

// Function to Update Item Quantity
function updateQuantity(name, delta) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.name !== name);
        }
    }
    saveAndRefresh();
}

// Function to Clear Cart
function clearCart() {
    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        saveAndRefresh();
    }
}

// Function to Save and Update UI
function saveAndRefresh() {
    localStorage.setItem('potteryCart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const totalDisplay = document.getElementById('cart-total-price');
    const countBadge = document.querySelector('.cart-count');

    // Update Nav Badge Count
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (countBadge) countBadge.innerText = totalQty;

    // Render Items in Drawer
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding-top:50px; color:#888;">Your cart is empty.</p>';
        totalDisplay.innerText = "Rs. 0";
        return;
    }

    let grandTotal = 0;
    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;
        return `
            <div style="display:flex; justify-content:space-between; margin-bottom:20px; border-bottom:1px solid #eee; padding-bottom:10px;">
                <div>
                    <h4 style="margin:0; font-size:0.9rem;">${item.name}</h4>
                    <p style="margin:5px 0; color:#666;">Rs. ${item.price.toLocaleString()}</p>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <button onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                </div>
                <div style="font-weight:bold;">Rs. ${itemTotal.toLocaleString()}</div>
            </div>
        `;
    }).join('');

    totalDisplay.innerText = "Rs. " + grandTotal.toLocaleString();
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    renderCart();

    // Attach click events to "Quick Add" buttons
    const productCards = document.querySelectorAll('.product-card:not(.sold-out)');
    
    productCards.forEach(card => {
        const btn = card.querySelector('.quick-add');
        if (btn) {
            btn.addEventListener('click', () => {
                const name = card.querySelector('h3').innerText;
                const priceText = card.querySelector('.product-price').innerText;
                // Extract only numbers from price string
                const price = parseFloat(priceText.replace(/[^\d.]/g, ''));
                addToCart(name, price);
            });
        }
    });

    // Toggle drawer on cart icon click
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) cartIcon.onclick = toggleCart;
});