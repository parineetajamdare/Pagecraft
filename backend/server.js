
require('dotenv').config();

let express = require('express');
let mongoose = require('mongoose');
let cors = require('cors');
let portfolioRoutes = require('./routes/portfolioRoutes')
let authRoutes = require('./routes/authRoutes');

let app = express();
let PORT = process.env.PORT || 5000;
app.use(cors({origin: 'http://localhost:5173'}));
app.use(express.json());
app.use('/api/portfolios', portfolioRoutes)
app.use('/api/auth', authRoutes);

//existing homepage route
app.get('/', (req, res) => {
    res.send('Pagecraft backend is running!');
});

//New API health check route
app.get('/api/health', (req,res)=>{
    res.json({
        success: true,
        message: 'Pagecraft API is healthy'
    });
});

let startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully!');

        app.listen(PORT, () => {
            console.log(`Pagecraft server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
    }
};

startServer();
