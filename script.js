document.addEventListener('DOMContentLoaded', () => {

    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');

    // Load cart from localStorage or initialize as an empty array
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Function to update the cart count in the UI
    const updateCartCount = () => {
        cartCountElement.textContent = cart.length;
    };

    // Function to save the cart to localStorage
    const saveCart = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
    };

    // Function to update the state of the buttons on page load
    const updateButtonStates = () => {
        addToCartButtons.forEach(button => {
            const productId = button.dataset.productId;
            // Check if an item with this ID is already in the cart
            const isInCart = cart.some(item => item.id === productId);
            if (isInCart) {
                button.textContent = 'Added!';
                button.disabled = true;
            }
        });
    };
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productElement = event.target;
            const product = {
                id: productElement.dataset.productId,
                name: productElement.dataset.name,
                price: parseFloat(productElement.dataset.price),
                quantity: 1
            };
            
            cart.push(product);
            saveCart();
            updateCartCount();

            // Provide user feedback
            button.textContent = 'Added!';
            button.disabled = true;
        });
    });

    // Initial setup on page load
    updateCartCount();
    updateButtonStates(); // <-- The new function is called here!
});