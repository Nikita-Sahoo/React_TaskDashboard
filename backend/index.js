import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import route from './routes/taskRoutes.js';

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URL = process.env.MONGODB_URL;

// MongoDB Connection
mongoose.connect(MONGODB_URL).then(() => {
    console.log('DB Connected Successfully.');
    
    // FIXED: Changed 'add.listen' to 'app.listen'
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
    
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

app.use('/api', route);