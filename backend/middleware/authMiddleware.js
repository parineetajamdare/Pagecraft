let jwt = require('jsonwebtoken');

let verifyToken = (req, res, next) => {
try{
    let authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({
            success: false,
            message: 'Access denied. No token provided.'
        });
    }

    let token = authHeader.split(' ')[1];
    let decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
} 
catch(error){
    return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
    });
}
};

module.exports = verifyToken;