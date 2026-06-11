// Cart State
let cart = JSON.parse(localStorage.getItem('pottery-cart')) || [];

// DOM Elements
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalElement = document.getElementById('cart-total-price');
const cartCountElement = document.querySelector('.cart-count');

// Toggle Cart Visibility
function toggleCart() {
    cartDrawer.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// Open cart when clicking the icon
document.querySelector('.cart-icon').addEventListener('click', toggleCart);

// Update UI
function updateCartUI() {
    // Update Count
    cartCountElement.innerText = cart.length;

    // Render Items
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; margin-top:2rem;">Your cart is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div style="display:flex; justify-content:space-between; margin-bottom:1rem; border-bottom:1px solid #eee; padding-bottom:0.5rem;">
                    <span>${item.name}</span>
                    <span>Rs. ${item.price}</span>
                    <button onclick="removeItem(${index})" style="background:none; border:none; cursor:pointer;">✕</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    cartTotalElement.innerText = `Rs. ${total}`;
    localStorage.setItem('pottery-cart', JSON.stringify(cart));
}

// Basic Cart Actions
function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function clearCart() {
    if(confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        updateCartUI();
    }
}

// Initial UI Load
updateCartUI();

// Reveal Animation on Scroll
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(window => {
        const windowHeight = window.innerHeight;
        const revealTop = window.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
            window.classList.add('active');
        }
    });
});