const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// Helper to check if string is valid ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Direct Buy Now (Create Order without using Cart)
router.post('/direct', async (req, res) => {
    const { userId, items, totalAmount } = req.body;

    console.log('=== DIRECT BUY NOW ORDER ===');
    console.log('UserId:', userId);
    console.log('Items:', JSON.stringify(items, null, 2));
    console.log('Total Amount:', totalAmount);

    try {
        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'No items provided for order' });
        }

        // Process items to ensure proper format
        const orderItems = await Promise.all(items.map(async (item) => {
            let productName = item.productName;
            let price = item.price;
            let image = item.image;
            let productId = item.productId;

            // If it's a valid ObjectId, try to get latest details from DB
            if (isValidObjectId(item.productId)) {
                try {
                    const dbProduct = await Product.findById(item.productId);
                    if (dbProduct) {
                        productName = dbProduct.productName;
                        price = dbProduct.price;
                        image = dbProduct.image;
                    }
                } catch (err) {
                    console.log('Product not found in DB, using provided details');
                }
            }

            return {
                productId: String(productId),
                productName: productName || 'Unknown Product',
                price: price || 0,
                size: item.size || 'Standard',
                quantity: item.quantity || 1,
                image: image || 'https://placehold.co/100x100'
            };
        }));

        // Simple Order ID generation
        const orderId = 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

        // Calculate Total on backend for verification
        const calculatedTotal = orderItems.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);

        // Use provided total if reasonable, otherwise use calculated
        const finalTotal = totalAmount > 0 ? totalAmount : calculatedTotal;

        console.log('Calculated Total:', calculatedTotal);
        console.log('Final Total:', finalTotal);

        const newOrder = await Order.create({
            orderId,
            userId,
            items: orderItems,
            totalAmount: finalTotal,
            orderStatus: 'Confirmed'
        });

        console.log('Direct order created successfully:', orderId);
        res.status(201).json(newOrder);

    } catch (error) {
        console.error('Direct order creation error:', error);
        res.status(500).json({ message: error.message });
    }
});

// Buy Now (Create Order from Cart)
router.post('/', async (req, res) => {
    const { userId, totalAmount: frontendTotal } = req.body;

    console.log('=== CREATE ORDER FROM CART ===');
    console.log('UserId:', userId);

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        console.log('Cart items count:', cart.items.length);

        // Map items to snapshot details, handling both DB and static products
        const orderItems = await Promise.all(cart.items.map(async (item) => {
            let productName = item.productName;
            let price = item.price;
            let image = item.image;
            let productId = item.productId;

            // If it's a valid ObjectId, try to get details from DB
            if (isValidObjectId(item.productId)) {
                try {
                    const dbProduct = await Product.findById(item.productId);
                    if (dbProduct) {
                        productName = dbProduct.productName;
                        price = dbProduct.price;
                        image = dbProduct.image;
                    }
                } catch (err) {
                    console.log('Product not found in DB, using stored details');
                }
            }

            return {
                productId: String(productId),
                productName: productName || 'Unknown Product',
                price: price || 0,
                size: item.size || 'Standard',
                quantity: item.quantity || 1,
                image: image || 'https://placehold.co/100x100'
            };
        }));

        // Simple Order ID generation
        const orderId = 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

        // Calculate Total on backend
        const calculatedTotal = orderItems.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);

        // Use frontend total if provided and reasonable, otherwise use calculated
        const totalAmount = frontendTotal > 0 ? frontendTotal : calculatedTotal;

        console.log('Order items:', JSON.stringify(orderItems, null, 2));
        console.log('Calculated Total:', calculatedTotal);
        console.log('Final Total:', totalAmount);

        const newOrder = await Order.create({
            orderId,
            userId,
            items: orderItems,
            totalAmount,
            orderStatus: 'Confirmed'
        });

        // Clear Cart after successful order
        cart.items = [];
        await cart.save();

        console.log('Order from cart created successfully:', orderId);
        res.status(201).json(newOrder);

    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({ message: error.message });
    }
});

// Get User Orders
router.get('/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({ message: error.message });
    }
});

// Get All Orders (Admin)
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find({}).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        console.error('Get all orders error:', error);
        res.status(500).json({ message: error.message });
    }
});

// Update Order Status (Admin)
router.put('/:orderId', async (req, res) => {
    const { orderStatus } = req.body;
    try {
        const order = await Order.findOneAndUpdate(
            { orderId: req.params.orderId },
            { orderStatus },
            { new: true }
        );
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json(order);
    } catch (error) {
        console.error('Update order error:', error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
