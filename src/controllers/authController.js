const bcrypt = require('bcryptjs');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { id } = require('zod/locales');
const DUMMY_HASH = '$2a$10$CwTycUXWue0Thq9StjUM0uJ8.2lM2yVwXQ7Wq3Zr1QYh4r8n0gG5K';


const register = async (req, res) => {
    const { name, email, password } = req.body;

    try {
         const existingUser = await User.findOne({ email });
         if(existingUser) {
            return res.status(409).json({ message: "Email already exists" });
         }

         const hashPassword = await bcrypt.hash(password, 10);
         const user = await User.create({ name, email, password: hashPassword });

         return res.status(201).json({
            message: "User created Successfully",
            user:{
                id: user.id,
                name: user.name,
                email:user.email,
                createdAt: user.createdAt,   
            }
         })
    } catch(err) {
          // duplicate key: two requests with the same email at the same time
        if (err.code === 11000) {
            return res.status(409).json({ message: "Email already registered" });
        }
        throw err; // Express 5 passes this to the error handler
    }
};



const login = async ( req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).select('+password');

        const isMatch = await bcrypt.compare(password, user ? user.password : DUMMY_HASH)
        if(!user || !isMatch) {
            return res.status(401).json({ message: "Invalid email or password"});
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        return res.status(200).json({
            message: "Login Successfull",
            token,
            data: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch(err) {
        throw err; // Express 5 passes this to the error handler
    }
}


module.exports = { register, login };