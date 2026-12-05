const jwt = require('jsonwebtoken');

const protectAPI = ( req, res, next ) => {
    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Unauthorized"})
    }


    try{
        const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
        req.user = { id: decoded.id};
        next();
    } catch(err) {
        return res.status(401).json({ message: "Invalid JWT"})
    }
};

module.exports = protectAPI;