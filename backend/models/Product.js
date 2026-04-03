const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productName: { type: String, required: true },
    price: { type: Number, required: true }, // Changed to Number for calculations
    description: { type: String },
    category: { type: String },
    concerns: [{ type: String }], // Array of skin concerns (e.g., "Breakouts & Acne", "Dullness & Uneven Tone")
    image: { type: String },
    sizes: [{ type: String }],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    countInStock: { type: Number, default: 0 }
});

module.exports = mongoose.model('Product', productSchema);
