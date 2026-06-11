// 1. DATA INITIALIZATION
let cart = JSON.parse(localStorage.getItem('potteryCart')) || [];

// 2. TOGGLE DRAWER
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    drawer.classList.toggle('open');
    overlay.classList.toggle('active');
}

function openCart() {
    document.getElementById('cart-drawer').classList.add('open');
    document.getElementById('cart-overlay').classList.add('active');
}

// 3. ADD ITEM TO CART
function addToCart(name, price, stock = 10) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        if (existingItem.quantity < stock) {
            existingItem.quantity += 1;
        } else {
            alert("Maximum stock reached for this handcrafted item.");
            return;
        }
    } else {
        cart.push({ name, price, quantity: 1, stock });
    }
    
    saveAndRefresh();
    openCart(); 
}

// 4. CHANGE QUANTITY
function updateQuantity(name, delta) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.name !== name);
        }
        if (item.quantity > item.stock) {
            alert("Cannot exceed available stock.");
            item.quantity = item.stock;
        }
    }
    saveAndRefresh();
}

// 5. CLEAR CART
function clearCart() {
    if (confirm("Clear your entire cart?")) {
        cart = [];
        saveAndRefresh();
    }
}

// 6. SAVE & RENDER
function saveAndRefresh() {
    localStorage.setItem('potteryCart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const totalDisplay = document.getElementById('cart-total-price');
    const countBadge = document.querySelector('.cart-count');

    // Update Nav Badge
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (countBadge) countBadge.innerText = totalQty;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding:50px 20px; color:#999;">Your cart is empty.</p>`;
        totalDisplay.innerText = "Rs. 0";
        return;
    }

    let grandTotal = 0;
    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;
        return `
            <div class="cart-item" style="display:flex; justify-content:space-between; margin-bottom:20px; border-bottom:1px solid #eee; padding-bottom:15px;">
                <div style="flex:1;">
                    <h4 style="margin:0; font-size:0.9rem; color:#333;">${item.name}</h4>
                    <p style="margin:5px 0; color:#777;">Rs. ${item.price.toLocaleString()}</p>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <button onclick="updateQuantity('${item.name}', -1)" style="width:25px; cursor:pointer;">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.name}', 1)" style="width:25px; cursor:pointer;">+</button>
                    </div>
                </div>
                <div style="font-weight:bold; color:#333;">Rs. ${itemTotal.toLocaleString()}</div>
            </div>`;
    }).join('');

    totalDisplay.innerText = "Rs. " + grandTotal.toLocaleString();
}

// 7. INITIALIZE BUTTONS
document.addEventListener('DOMContentLoaded', () => {
    renderCart();

    // Map "Quick Add" buttons to the addToCart function
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const btn = card.querySelector('.quick-add');
        const name = card.querySelector('h3').innerText;
        const priceText = card.querySelector('.product-price').innerText;
        // Convert "Rs. 1,650.00" to Number 1650
        const price = parseFloat(priceText.replace(/[^\d.]/g, ''));

        if (btn) {
            btn.onclick = (e) => {
                e.preventDefault();
                addToCart(name, price);
            };
        }
    });

    // Cart Icon Toggle
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) cartIcon.onclick = toggleCart;
});



