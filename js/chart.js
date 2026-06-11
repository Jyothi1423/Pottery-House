/**
 * THE POTTERY HOUSE - GLOBAL CART LOGIC
 * This script handles persistence (localStorage), Navbar updates, 
 * and the Side Cart Drawer behavior.
 */

// --- 1. GLOBAL VARIABLES ---
const cartDisplay = document.querySelector('.cart-count');
const sideCart = document.getElementById('sideCart');
const overlay = document.getElementById('overlay');
const cartItemsList = document.getElementById('cartItemsList');
const subtotalElement = document.getElementById('subtotal-price');

// Load the count from browser memory (defaults to 0 if empty)
let currentCount = parseInt(localStorage.getItem('cartValue')) || 0;
const itemPrice = 1350; // Price of the Déesse Tumbler

// --- 2. INITIALIZATION ---
// Runs as soon as the page loads to show the correct cart number
window.addEventListener('DOMContentLoaded', () => {
    updateUI();
});

// --- 3. CORE FUNCTIONS ---

/**
 * Adds an item to the cart, saves to memory, and opens the side drawer.
 */
function addToCart() {
    currentCount++;
    saveAndSync();
    
    // Provide visual feedback on the navbar icon
    if (cartDisplay) {
        cartDisplay.classList.add('bump');
        setTimeout(() => cartDisplay.classList.remove('bump'), 300);
    }

    // Automatically open the side cart to show the user the item was added
    openCart();
}

/**
 * Resets the cart back to zero and wipes browser memory.
 */
function clearCart() {
    if (confirm("Are you sure you want to clear your cart?")) {
        currentCount = 0;
        saveAndSync();
        
        // Update the list visually
        if (cartItemsList) {
            cartItemsList.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        }
        
        // Close the cart after a short delay
        setTimeout(closeCart, 500);
    }
}

/**
 * Saves current data to localStorage and updates all UI elements.
 */
function saveAndSync() {
    localStorage.setItem('cartValue', currentCount);
    updateUI();
}

/**
 * Updates all text elements (Navbar and Side Cart totals).
 */
function updateUI() {
    // Update Navbar count
    if (cartDisplay) {
        cartDisplay.innerText = currentCount;
    }

    // Update Side Cart Subtotal
    if (subtotalElement) {
        const total = currentCount * itemPrice;
        subtotalElement.innerText = `Rs. ${total.toLocaleString()}`;
    }

    // Update Side Cart Item List (Simplified for this version)
    if (cartItemsList && currentCount > 0) {
        cartItemsList.innerHTML = `
            <div class="cart-item">
                <div class="item-info">
                    <p><strong>Parizaad - Déesse Tumbler</strong></p>
                    <p>Qty: ${currentCount} × Rs. ${itemPrice}</p>
                </div>
            </div>
        `;
    } else if (cartItemsList) {
        cartItemsList.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    }
}

// --- 4. DRAWER CONTROLS ---

function toggleCart() {
    if (sideCart.classList.contains('active')) {
        closeCart();
    } else {
        openCart();
    }
}

function openCart() {
    if (sideCart && overlay) {
        sideCart.classList.add('active');
        overlay.classList.add('active');
    }
}

function closeCart() {
    if (sideCart && overlay) {
        sideCart.classList.remove('active');
        overlay.classList.remove('active');
    }
}

// Close cart if user clicks the dark overlay
if (overlay) {
    overlay.addEventListener('click', closeCart);
}



// const cartDisplay = document.querySelector('.cart-count');
// const sideCart = document.getElementById('sideCart');
// const overlay = document.getElementById('overlay');
// const cartItemsList = document.getElementById('cartItemsList');
// const subtotalElement = document.getElementById('subtotal-price');

// let currentCount = parseInt(localStorage.getItem('cartValue')) || 0;
// const itemPrice = 1350;

window.addEventListener('DOMContentLoaded', updateUI);

function toggleCart() {
    sideCart.classList.toggle('active');
    overlay.classList.toggle('active');
}

function addToCart() {
    currentCount++;
    saveAndSync();
    if (!sideCart.classList.contains('active')) toggleCart();
}

function changeQty(amt) {
    currentCount += amt;
    if (currentCount < 1) currentCount = 1;
    saveAndSync();
}

function removeItem() {
    currentCount = 0;
    saveAndSync();
}

function saveAndSync() {
    localStorage.setItem('cartValue', currentCount);
    updateUI();
}

function updateUI() {
    if (cartDisplay) cartDisplay.innerText = currentCount;
    if (subtotalElement) subtotalElement.innerText = `Rs. ${(currentCount * itemPrice).toLocaleString()}.00`;
    
    if (cartItemsList && currentCount > 0) {
        cartItemsList.innerHTML = `
            <div class="drawer-item">
                <img src="thumb.jpg" class="item-img">
                <div class="item-details">
                    <div class="item-header">
                        <span>Parizaad - Déesse Tumbler</span>
                        <span>Rs. 1,350.00</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <button onclick="changeQty(-1)">-</button>
                        <span>${currentCount}</span>
                        <button onclick="changeQty(1)">+</button>
                        <a href="#" onclick="removeItem()" style="margin-left:auto; font-size:11px; color:#d699a2;">Remove</a>
                    </div>
                </div>
            </div>`;
    } else {
        cartItemsList.innerHTML = '<p style="text-align:center;">Your cart is empty.</p>';
    }
}