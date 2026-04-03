const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// Helper to check if string is valid ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Add to Cart
router.post('/add', async (req, res) => {
    const { userId, productId, size = 'Standard', quantity, productName, price, image } = req.body;

    console.log('=== ADD TO CART REQUEST ===');
    console.log('UserId:', userId);
    console.log('ProductId:', productId);
    console.log('Size:', size);
    console.log('Quantity:', quantity);
    console.log('Type of quantity:', typeof quantity);

    try {
        let cart = await Cart.findOne({ userId });

        // Prepare the item data
        let itemData = {
            productId,
            size,
            quantity: Number(quantity) || 1
        };

        console.log('Processed quantity:', itemData.quantity);

        // For static products (non-ObjectId), store product details
        if (!isValidObjectId(productId)) {
            itemData.productName = productName;
            itemData.price = price;
            itemData.image = image;
        }

        if (cart) {
            // Cart exists for user
            const existingItemIndex = cart.items.findIndex(
                p => String(p.productId) === String(productId) && p.size === size
            );

            if (existingItemIndex > -1) {
                // Product exists in cart, update quantity
                const oldQuantity = cart.items[existingItemIndex].quantity;
                cart.items[existingItemIndex].quantity += Number(quantity) || 1;
                const newQuantity = cart.items[existingItemIndex].quantity;

                console.log(`Item exists in cart. Old quantity: ${oldQuantity}, Adding: ${Number(quantity)}, New quantity: ${newQuantity}`);

                // Update product details if provided (for static products)
                if (productName) cart.items[existingItemIndex].productName = productName;
                if (price) cart.items[existingItemIndex].price = price;
                if (image) cart.items[existingItemIndex].image = image;
            } else {
                // Product does not exist in cart, add new item
                console.log('Adding new item to cart with quantity:', itemData.quantity);
                cart.items.push(itemData);
            }
            cart = await cart.save();
            console.log('Cart saved successfully');
            res.status(200).json(cart);
        } else {
            // No cart for user, create new cart
            console.log('Creating new cart with quantity:', itemData.quantity);
            const newCart = await Cart.create({
                userId,
                items: [itemData]
            });
            res.status(201).json(newCart);
        }
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({ message: error.message });
    }
});

// View Cart
router.get('/:userId', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart || cart.items.length === 0) {
            return res.json([]);
        }

        // Process items - try to populate DB products, keep static product info
        const enrichedItems = await Promise.all(cart.items.map(async (item) => {
            const itemObj = item.toObject();

            // Try to get product from database if it's a valid ObjectId
            if (isValidObjectId(item.productId)) {
                try {
                    const product = await Product.findById(item.productId);
                    if (product) {
                        itemObj.productId = {
                            _id: product._id,
                            productName: product.productName,
                            price: product.price,
                            image: product.image
                        };
                    }
                } catch (err) {
                    // Product not found in DB, use stored details
                    console.log('Product not found in DB:', item.productId);
                }
            }

            return itemObj;
        }));

        res.json(enrichedItems);
    } catch (error) {
        console.error('View cart error:', error);
        res.status(500).json({ message: error.message });
    }
});

// Update Quantity / Size
router.put('/update', async (req, res) => {
    const { userId, productId, size, quantity } = req.body;

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const itemIndex = cart.items.findIndex(
            p => String(p.productId) === String(productId) && p.size === size
        );

        if (itemIndex > -1) {
            if (quantity > 0) {
                cart.items[itemIndex].quantity = quantity;
            } else {
                // Remove item if quantity is 0 or less
                cart.items.splice(itemIndex, 1);
            }
            await cart.save();
            res.json(cart);
        } else {
            res.status(404).json({ message: 'Item not found in cart' });
        }

    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({ message: error.message });
    }
});

// Remove item from cart
router.delete('/remove', async (req, res) => {
    const { userId, productId, size } = req.body;

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = cart.items.filter(
            item => !(String(item.productId) === String(productId) && item.size === size)
        );

        await cart.save();
        res.json({ message: 'Item removed', cart });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({ message: error.message });
    }
});

// Clear cart
router.delete('/clear/:userId', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });
        if (cart) {
            cart.items = [];
            await cart.save();
        }
        res.json({ message: 'Cart cleared' });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
