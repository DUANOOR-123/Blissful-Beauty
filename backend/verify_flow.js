
// Actually I'll use built-in fetch.

const BASE_URL = 'http://localhost:5000/api';

async function runTest() {
    console.log('--- STARTING BACKEND TESTS ---');

    // 1. Signup
    console.log('\n[1] Testing Signup...');
    let userId;
    const userEmail = 'testuser' + Date.now() + '@example.com';
    try {
        const signupRes = await fetch(`${BASE_URL}/users/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullName: 'Test User', email: userEmail, password: 'password123' })
        });
        const signupData = await signupRes.json();
        console.log('Signup Status:', signupRes.status);
        console.log('Signup Response:', signupData);
        if (signupRes.ok) userId = signupData._id;
    } catch (e) { console.error('Signup Error:', e); }

    if (!userId) {
        console.error('Stopping tests due to Signup failure');
        return;
    }

    // 2. Login
    console.log('\n[2] Testing Login...');
    try {
        const loginRes = await fetch(`${BASE_URL}/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail, password: 'password123' })
        });
        const loginData = await loginRes.json();
        console.log('Login Status:', loginRes.status);
        // console.log('Login Response:', loginData);
    } catch (e) { console.error('Login Error:', e); }

    // 3. Seed Products
    console.log('\n[3] Testing Product Seeding...');
    let productId;
    try {
        const seedRes = await fetch(`${BASE_URL}/products/seed`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify([
                { productName: 'Glow Serum', price: '$29.99' },
                { productName: 'Night Cream', price: '$45.00' }
            ])
        });
        const seedData = await seedRes.json();
        console.log('Seed Status:', seedRes.status);
        if (seedRes.ok) productId = seedData[0]._id;
    } catch (e) { console.error('Seed Error:', e); }

    // 4. Get Products
    console.log('\n[4] Testing Get Products...');
    try {
        const getProdRes = await fetch(`${BASE_URL}/products`);
        const getProdData = await getProdRes.json();
        console.log('Products found:', getProdData.length);
    } catch (e) { console.error('Get Products Error:', e); }

    // 5. Add to Cart
    console.log('\n[5] Testing Add to Cart...');
    try {
        const cartRes = await fetch(`${BASE_URL}/cart/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, productId, size: '50ml', quantity: 2 })
        });
        const cartData = await cartRes.json();
        console.log('Cart Status:', cartRes.status);
        // console.log('Cart Data:', cartData);
    } catch (e) { console.error('Cart Error:', e); }

    // 6. View Cart
    console.log('\n[6] Testing View Cart...');
    try {
        const viewCartRes = await fetch(`${BASE_URL}/cart/${userId}`);
        const viewCartData = await viewCartRes.json();
        console.log('Cart Items:', viewCartData.length);
        console.log('First Item:', viewCartData[0]);
    } catch (e) { console.error('View Cart Error:', e); }

    // 7. Buy Now (Order)
    console.log('\n[7] Testing Order Creation...');
    try {
        const orderRes = await fetch(`${BASE_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, totalAmount: 59.98 })
        });
        const orderData = await orderRes.json();
        console.log('Order Status:', orderRes.status);
        console.log('Order ID:', orderData.orderId);
    } catch (e) { console.error('Order Error:', e); }

    console.log('\n--- TESTS COMPLETED ---');
}

runTest();
