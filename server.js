require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const router = require('./routes/tasks');
const cors = require('cors'); //cross origin resource sharing

const app = express();
const PORT = process.env.PORTS || 5000;
const MONGO_URI = process.env.Mongo_URI;

app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
})); 
app.use(express.json()); // Middleware to parse JSON bodies

// MongoDB connection
mongoose.connect(MONGO_URI,{useNewUrlParser: true, useUnifiedTopology: true})
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err)
})


// Routes
app.use('/api/tasks', router);
