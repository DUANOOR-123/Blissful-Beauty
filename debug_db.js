const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, 'backend/.env') });

const run = async () => {
    console.log("1. Starting DB Check...");
    console.log("   URI:", process.env.MONGO_URI);

    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });
        console.log("2. Connected successfully via Mongoose!");

        // Check what database we are actually in
        const dbName = mongoose.connection.db.databaseName;
        console.log(`3. Current Database Name: '${dbName}'`);

        // List all collections
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log("4. Collections found in DB:");
        collections.forEach(c => console.log(`   - ${c.name}`));

        // Check Carts specifically
        const collectionName = 'carts';
        // Mongoose model 'Cart' usually maps to 'carts'

        const count = await mongoose.connection.db.collection(collectionName).countDocuments();
        console.log(`5. Count of documents in '${collectionName}': ${count}`);

        if (count > 0) {
            const items = await mongoose.connection.db.collection(collectionName).find({}).toArray();
            console.log("6. DUMPING CART CONTENTS:");
            console.log(JSON.stringify(items, null, 2));
        } else {
            console.log("   (Table is empty)");
        }

    } catch (err) {
        console.error("ERROR:", err);
    } finally {
        await mongoose.disconnect();
        console.log("7. Disconnected.");
    }
};

run();
