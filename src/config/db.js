const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected successfully`);
    } catch(err) {
        console.error("Failed to connect the MongoDB:", err);
        process.exit(1); // Immedietly stop connection between server and DB
    }
};

module.exports = connectDB;