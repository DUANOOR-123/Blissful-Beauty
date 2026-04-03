const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const Product = require('../models/Product');

// 1. Admin Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const admin = await Admin.findOne({ username, password });
        if (admin) {
            res.json({ message: 'Login successful', adminId: admin._id });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. Admin Signup (Internal Use mainly to create the first admin)
router.post('/signup', async (req, res) => {
    const { username, password } = req.body;
    try {
        const newAdmin = await Admin.create({ username, password });
        res.status(201).json(newAdmin);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 3. Create Product
router.post('/products', async (req, res) => {
    const { productName, price, description, category, concerns, image, sizes } = req.body;
    try {
        const newProduct = await Product.create({
            productName,
            price: Number(price), // Ensure number
            description,
            category,
            concerns: concerns || [], // Default to empty array if not provided
            image,
            sizes
        });
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. Update Product
router.put('/products/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 5. Delete Product
router.delete('/products/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
