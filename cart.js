document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    const cartCountElement = document.getElementById('cart-count');

    // Load cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const updateCartCount = () => {
        cartCountElement.textContent = cart.length;
    };

    const displayCartItems = () => {
        cartItemsContainer.innerHTML = ''; // Clear existing items
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="py-4 text-gray-500">Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                // Create a div for each cart item
                const itemElement = document.createElement('div');
                itemElement.className = 'flex justify-between items-center py-4';
                itemElement.innerHTML = `
                    <div>
                        <h3 class="font-semibold">${item.name}</h3>
                        <p class="text-gray-600">Price: ₹${item.price.toFixed(2)}</p>
                    </div>
                    <p class="font-bold">₹${(item.price * item.quantity).toFixed(2)}</p>
                `;
                cartItemsContainer.appendChild(itemElement);
                total += item.price * item.quantity;
            });
        }
        
        cartTotalElement.textContent = `₹${total.toFixed(2)}`;
    };

    // Initial setup
    updateCartCount();
    displayCartItems();
});