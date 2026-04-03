const mongoose = require('mongoose');
const Admin = require('./models/Admin');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blissful_beauty';

async function seedAdmin() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        // Check if admin exists
        const existingAdmin = await Admin.findOne({ username: 'admin' });
        if (existingAdmin) {
            console.log('Admin already exists. Updating password...');
            existingAdmin.password = 'password123';
            await existingAdmin.save();
            console.log('Admin password updated to: password123');
        } else {
            console.log('Creating new admin...');
            await Admin.create({
                username: 'admin',
                password: 'password123'
            });
            console.log('Admin user created successfully!');
        }
        process.exit(0);
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
}

seedAdmin();
