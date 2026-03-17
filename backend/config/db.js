const mongoose = require('mongoose');

const connectDB = async () => {
    const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

    try {
        await mongoose.connect(uri);
        console.log('MongoDB Connected');
    } catch (err) {
        console.error('Database Connection Error:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
