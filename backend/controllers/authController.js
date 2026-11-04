let bcrypt = require('bcryptjs');
let jwt = require('jsonwebtoken')
let User = require('../models/User');

let register = async (req, res) => {
    try {
        let name = req.body.name;
        let email = req.body.email;
        let password = req.body.password;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and password are required'
            });
        }

        let existingUser = await User.findOne({ email: email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        let hashedPassword = await bcrypt.hash(password, 10);

        let newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        return res.status(201).json({
            success: true,
            message: 'User registered successfully'
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        console.error('Registration error:', error);

        return res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
};

let login = async (req, res) => {
    try{
    let email = req.body.email;
    let password = req.body.password;

    if (!email || !password) {
    return res.status(400).json({
        success: false,
        message: 'Email and password are required'
    });
    }

    let existingUser = await User.findOne({ email: email });

    if (!existingUser) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        });
    }

    let isPasswordValid = await bcrypt.compare(password, existingUser.password);
    if(!isPasswordValid){
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        })
    }

    let token = jwt.sign(
        { userId: existingUser._id},
        process.env.JWT_SECRET,
        { expiresIn: '1d'}
    );

    return res.status(200).json({
        success:true,
        message:'Login successful',
        token: token,
        user: {
            id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email
        }
    });
} catch(error){
    console.error('Login error:', error);
    return res.status(500).json({
        success: false,
        message:'server error during login'
    });
}

};

module.exports = { register, login };
