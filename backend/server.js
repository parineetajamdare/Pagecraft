
require('dotenv').config();

let express = require('express');
let mongoose = require('mongoose');

let app = express();
let PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Pagecraft backend is running!');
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
