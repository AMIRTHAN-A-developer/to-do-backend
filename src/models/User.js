const mongoose = require("mongoose");
const { lowercase } = require("zod");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        trim: true
    },
    email: {
        type: String,
        require: true,
        trim: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        require: true,
        select: false
    }
},
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);