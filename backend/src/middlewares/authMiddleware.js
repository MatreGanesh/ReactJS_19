const jwt = require('jsonwebtoken');

// Token verification
const verifyToken = (req, res, next) => {
    let token;
    let authHeaders = req.headers['Authorization'] || req.headers['authorization'];

    if (authHeaders && authHeaders.startsWith("Bearer")) {
        token = authHeaders.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            console.log("The Decoded user is", decoded)
            next();
        } catch (error) {
            return res.status(400).json({ message: 'Token is not valid' });
        }
    } else {
        return res.status(401).json({ message: 'No token, authorization denied' });

    }

};


module.exports = verifyToken;
