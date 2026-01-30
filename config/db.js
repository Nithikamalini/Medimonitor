const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    const isLocal = String(process.env.USE_LOCAL_DB).toLowerCase().trim() === 'true';

    if (isLocal) {
        console.log('-------------------------------------------');
        console.log('📦 MODE: LOCAL DATABASE (Offline)');
        console.log('✅ Ready to save to data/db.json');
        console.log('-------------------------------------------');
        return;
    }

    try {
        console.log('☁️  MODE: CLOUD DATABASE (Connecting...)');
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 3000
        });
        console.log('✅ MongoDB Connected Successfully!');
    } catch (err) {
        console.error('❌ Cloud Error:', err.message);
        console.log('⚠️  Falling back to LOCAL MODE...');
        process.env.USE_LOCAL_DB = 'true';
    }
};

module.exports = connectDB;
