const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    orderId: { type: String, required: true }, // Auto-generated
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            // Support both ObjectId and string slug for productId
            productId: { type: mongoose.Schema.Types.Mixed },
            productName: String,
            price: Number,
            size: String,
            quantity: Number,
            image: String
        }
    ],
    totalAmount: { type: Number, required: true },
    orderStatus: { type: String, default: 'Pending' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
