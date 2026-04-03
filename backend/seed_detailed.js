// Using native fetch or ensuring node 18+

// Product Data from Acneserum.html
const acneSerum = {
    productName: "Acne Serum",
    price: 2200,
    description: "Tackle stubborn acne, clear blackheads, and refine your pores with our powerful Acne Serum. Created with 1.5% Salicylic Acid, Glycolic Acid, and Niacinamide. Helps reduce inflammation and promote healing of acne marks.",
    category: "Serums",
    image: "https://shopblissfulbeauty.com/cdn/shop/files/16_4baada09-1de9-4a47-afe0-e1f671b3dd43.jpg?v=1738904197",
    sizes: ["30ml", "50ml"],
    countInStock: 100,
    rating: 4.5,
    numReviews: 120
};

async function seed() {
    try {
        console.log("Seeding Product...");
        const response = await fetch('http://localhost:5000/api/products/seed', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify([acneSerum])
        });
        const data = await response.json();
        console.log("Seed Result:", data);
        console.log("Product ID:", data[0]._id);
    } catch (err) {
        console.error("Seed Error:", err);
    }
}

// Wait for server to be ready or run manually
// seed();
// I will run this via node directly after server start
// But wait, using fetch requires the server to be running.
// If I run this script standalone, it fails if server isn't up.
// Better to just have a script I can run.

if (require.main === module) {
    seed();
}
