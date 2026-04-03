const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            // For database products, this will be ObjectId
            // For static products, this will be the string slug ID
            productId: { type: mongoose.Schema.Types.Mixed, required: true },
            size: { type: String, default: 'Standard' },
            quantity: { type: Number, default: 1 },
            // Store product details for static products (not in DB)
            productName: { type: String },
            price: { type: Number },
            image: { type: String }
        }
    ]
});

module.exports = mongoose.model('Cart', cartSchema);
