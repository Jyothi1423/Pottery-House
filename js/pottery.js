document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();

    // Handle the Notify Me button
    const notifyBtn = document.querySelector('.btn-submit');
    const emailInput = document.querySelector('.input-group input');

    if (notifyBtn) {
        notifyBtn.addEventListener('click', () => {
            if (emailInput.value.includes('@')) {
                alert("Thank you! You've been added to our waitlist.");
                emailInput.value = '';
            } else {
                alert("Please enter a valid email address.");
            }
        });
    }

    // Connect Cart Icon (Redirect to Shop or Open Drawer if you add the drawer HTML here)
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            // Since the drawer isn't in your pottery.html provided, 
            // we redirect back to the Shop to view the cart.
            window.location.href = 'Shop.html'; 
        });
    }
});

// Function to pull cart data from LocalStorage and update the 🛒 number
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('potteryCart')) || [];
    const countBadge = document.querySelector('.cart-count');
    
    if (countBadge) {
        const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
        countBadge.innerText = totalQty;
    }
}