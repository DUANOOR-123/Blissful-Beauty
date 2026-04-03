const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String, // Plain text as requested for simplicity
        required: true
    }
});

module.exports = mongoose.model('Admin', adminSchema);
