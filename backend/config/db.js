const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            // These options are no longer necessary in Mongoose 6+, but keeping for compatibility if using older versions, 
            // though user installed latest. Let's keep it clean.
            // useNewUrlParser: true, 
            // useUnifiedTopology: true 
        });

        console.log('MongoDB Connected Successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
