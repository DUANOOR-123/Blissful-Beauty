// mainfolder/js/cart-logic.js
console.log("Cart Logic Loaded");

// Helper to get userId
function getUserId() {
    return localStorage.getItem('userId');
}

// 1. Handle Add to Cart
// Added silent parameter for Buy Now flow
async function addToCart(productId, size, quantity, silent = false) {
    const userId = getUserId();
    if (!userId) {
        // Just redirect if no ID, don't nag.
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/api/cart/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, productId, size, quantity })
        });
        const data = await response.json();
        if (response.ok) {
            // Only show alert if NOT silent (Manual Add to Cart)
            if (!silent) alert("Added to cart successfully!");
        } else {
            alert("Error adding to cart: " + data.message);
        }
    } catch (error) {
        console.error("Cart Error:", error);
        alert("Failed to connect to server.");
    }
}

// Helper to update cart quantity (Sets specific value)
async function updateCart(productId, size, quantity) {
    const userId = getUserId();
    try {
        await fetch('http://localhost:5000/api/cart/update', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, productId, size, quantity })
        });
    } catch (e) { console.error("Update error", e); }
}

// 2. Buy Now Logic (Smart Checkout)
async function buyNow(productId, size, quantity) {
    const userId = getUserId();
    if (!userId) {
        window.location.href = "login.html";
        return;
    }

    try {
        // Step A: Check current cart state
        const cartRes = await fetch(`http://localhost:5000/api/cart/${userId}`);
        const cartItems = await cartRes.json();

        // Find if this item is already in cart
        const existingItem = cartItems.find(item =>
            (item.productId._id === productId || item.productId === productId) &&
            item.size === size
        );

        if (existingItem) {
            // Item exists.
            // If the quantity in cart is DIFFERENT from what user just clicked, update it.
            // If it is the SAME (e.g. user added 10, clicked Buy Now with 10), we effectively do nothing (keep it 10).
            // But to be safe and ensure "Buy Now" buys EXACTLY what is shown, we force an update to the UI quantity.
            if (existingItem.quantity !== quantity) {
                await updateCart(productId, size, quantity);
            }
            // If equal, no API call needed.
        } else {
            // Item not in cart, Add it.
            await addToCart(productId, size, quantity, true);
        }

        // Step B: Create Order
        const response = await fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId })
        });

        const data = await response.json();
        if (response.ok) {
            alert("Order placed successfully! Order ID: " + data.orderId);
            // Optional: Redirect to order history or success page
            window.location.href = "shopall.html";
        } else {
            alert("Order failed: " + data.message);
        }

    } catch (error) {
        console.error("Order Error:", error);
        alert("An error occurred while placing order.");
    }
}

// Initialize Page Logic
document.addEventListener('DOMContentLoaded', async () => {
    let productID = null;

    try {
        const res = await fetch('http://localhost:5000/api/products');
        const products = await res.json();
        const acneSerum = products.find(p => p.productName === "Acne Serum");
        if (acneSerum) {
            productID = acneSerum._id;
            console.log("Product ID found:", productID);
        } else {
            console.error("Acne Serum not found in DB. Run seed!");
        }
    } catch (e) { console.error("Error fetching product ID", e); }


    const quantityInput = document.querySelector('input[type="text"][readonly]');
    const btnPlus = document.querySelector('.fa-plus').parentElement;
    const btnMinus = document.querySelector('.fa-minus').parentElement;
    const btnAddToCart = document.getElementById('addToCart');
    const btnBuyNow = document.getElementById('buyNow');

    // Quantity Logic
    btnPlus.addEventListener('click', () => {
        let val = parseInt(quantityInput.value);
        quantityInput.value = val + 1;
    });

    btnMinus.addEventListener('click', () => {
        let val = parseInt(quantityInput.value);
        if (val > 1) quantityInput.value = val - 1;
    });

    // Add to Cart Click
    btnAddToCart.addEventListener('click', () => {
        if (!productID) { alert("Product not loaded yet. Is server running?"); return; }
        const qty = parseInt(quantityInput.value);
        addToCart(productID, window.selectedSize, qty, false); // Not silent
    });

    // Buy Now Click
    btnBuyNow.addEventListener('click', () => {
        if (!productID) { alert("Product not loaded yet."); return; }
        const qty = parseInt(quantityInput.value);
        buyNow(productID, window.selectedSize, qty);
    });

    // Check Login State for UI
    const userId = getUserId();
    if (userId) {
        // Find existing "Sign In" links and change them to Logout? 
        // Or just find a specific container. 
        // For this task, I'll assume I'm adding a specific Logout ID in HTML.
        const logoutBtn = document.getElementById('nav-logout');
        if (logoutBtn) {
            logoutBtn.classList.remove('hidden');
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                logout();
            });
        }

        // Also hide Sign In keys if possible, but that requires more specific IDs.
    }
});

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        alert("Logged out successfully.");
        window.location.href = "login.html";
    }
}
