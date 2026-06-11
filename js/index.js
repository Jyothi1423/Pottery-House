// 1. Load data from LocalStorage immediately
let cart = JSON.parse(localStorage.getItem('potteryCart')) || [];

// 2. Add to Cart Function
function addToCart(name, price, stock = 10) {
    const existingItem = cart.find(item => item.name === name);
    const currentQty = existingItem ? existingItem.quantity : 0;

    if (currentQty >= stock) {
        alert("Sorry, this item is out of stock!");
        return;
    }

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1, stock });
    }

    saveCart();
    alert(`${name} added to cart!`);
}

// 3. Global Clear Cart Function (Applies to all pages)
function clearCart() {
    if (confirm("Are you sure you want to empty your entire cart? This will clear it on all pages.")) {
        cart = [];
        saveCart();
    }
}

// 4. Change Quantity (used inside the cart drawer)
function changeQuantity(name, delta) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += delta;
        if (item.quantity > item.stock) {
            alert("Cannot exceed available stock.");
            item.quantity = item.stock;
        }
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.name !== name);
        }
    }
    saveCart();
}

// 5. Save and Update
function saveCart() {
    // Save to browser memory (shared across all .html files)
    localStorage.setItem('potteryCart', JSON.stringify(cart));
    updateUI();
}

// 6. Update the Visuals on the Page
function updateUI() {
    // Update the floating count on the 🛒 icon
    const countUI = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (countUI) countUI.innerText = totalItems;

    // Update the Cart Drawer (if it exists on the page)
    const list = document.getElementById('cart-items');
    const totalDisplay = document.getElementById('cart-total');

    if (list) {
        if (cart.length === 0) {
            list.innerHTML = '<p style="text-align:center; color:#888;">Your cart is empty.</p>';
            if (totalDisplay) totalDisplay.innerText = "Rs. 0";
            return;
        }

        let grandTotal = 0;
        list.innerHTML = cart.map(item => {
            const itemTotal = item.price * item.quantity;
            grandTotal += itemTotal;
            return `
                <div class="cart-item" style="display:flex; justify-content:space-between; margin-bottom:1rem; border-bottom:1px solid #eee; padding-bottom:10px;">
                    <div>
                        <div style="font-weight:bold;">${item.name}</div>
                        <div style="font-size:0.9em; color:#555;">Rs. ${item.price.toLocaleString()}</div>
                        <div style="margin-top:5px;">
                            <button onclick="changeQuantity('${item.name}', -1)">-</button>
                            <span style="margin:0 10px;">${item.quantity}</span>
                            <button onclick="changeQuantity('${item.name}', 1)">+</button>
                        </div>
                    </div>
                    <div style="font-weight:bold;">Rs. ${itemTotal.toLocaleString()}</div>
                </div>`;
        }).join('');

        if (totalDisplay) totalDisplay.innerText = "Rs. " + grandTotal.toLocaleString();
    }
}

// 7. Initialize UI when page loads
document.addEventListener('DOMContentLoaded', updateUI);



// 1. DATA INITIALIZATION
// let cart = JSON.parse(localStorage.getItem('potteryCart')) || [];

// 2. TOGGLE DRAWER VISIBILITY
function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('active');
}

// Open cart automatically when item is added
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
            alert("Max stock reached for this item.");
            return;
        }
    } else {
        cart.push({ name, price, quantity: 1, stock });
    }
    
    saveAndRefresh();
    openCart(); // Show the user the item was added
}

// 4. GLOBAL CLEAR (Requirement: Applies to all pages)
function clearCart() {
    if (confirm("Are you sure? This will empty your cart on all pages.")) {
        cart = [];
        saveAndRefresh();
    }
}

// 5. CHANGE QUANTITY
function updateQuantity(name, change) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.name !== name);
        }
    }
    saveAndRefresh();
}

// 6. SAVE & SYNC
function saveAndRefresh() {
    localStorage.setItem('potteryCart', JSON.stringify(cart));
    renderCart();
}

// 7. RENDER UI
function renderCart() {
    const container = document.getElementById('cart-items-container');
    const totalDisplay = document.getElementById('cart-total-price');
    const countBadge = document.querySelector('.cart-count');

    // Update Badge Count
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (countBadge) countBadge.innerText = totalQty;

    // Update List
    if (cart.length === 0) {
        container.innerHTML = `<p class="empty-msg">Your cart is currently empty.</p>`;
        totalDisplay.innerText = "Rs. 0";
        return;
    }

    let grandTotal = 0;
    container.innerHTML = cart.map(item => {
        grandTotal += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>Rs. ${item.price.toLocaleString()}</p>
                </div>
                <div class="item-controls">
                    <button onclick="updateQuantity('${item.name}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.name}', 1)">+</button>
                </div>
            </div>
        `;
    }).join('');

    totalDisplay.innerText = "Rs. " + grandTotal.toLocaleString();
}

// 8. INITIALIZE & EVENT LISTENERS
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    // Connect the 🛒 icon in your nav to open the drawer
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.style.cursor = "pointer";
        cartIcon.onclick = toggleCart;
    }
});