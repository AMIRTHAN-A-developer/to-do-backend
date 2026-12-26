const mongoose = require("mongoose");

let connection = null; // reused across requests

const connectDB = () => {
    if (!connection) {
        connection = mongoose.connect(process.env.MONGODB_URI)
            .then((conn) => {
                console.log(`MongoDB connected successfully`);
                return conn;
            })
            .catch((err) => {
                connection = null; // allow the next request to retry
                console.error("Failed to connect the MongoDB:", err);
                throw err;
            });
    }
    return connection;
};

module.exports = connectDB;