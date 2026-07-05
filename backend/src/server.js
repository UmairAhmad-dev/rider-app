import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/authRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();

// 🚨 1. CORS is mounted at the very top of the execution stack.
// Setting origin directly to a string makes it bulletproof for credentials.
app.use(cors({
  origin: 'http://localhost:5175', 
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
}));

// 🚨 2. Standard body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Expose static local folder path structure
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}
app.use('/uploads', express.static('uploads'));

// 🚨 3. Inject Endpoints AFTER middleware parsers are bound
app.use('/api/auth', authRoutes);

// Connect to MongoDB
const databaseUri = process.env.MONGO_URI || 'mongodb+srv://umairahmaddev_db_user:UmairFlash2026@cluster0.kuiytmv.mongodb.net/flashrider?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(databaseUri)
  .then(() => {
    console.log('✓ Secure Connection to MongoDB Cluster Established.');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Fleet Server running on port ${PORT}`));
  })
  .catch(err => console.error('CRITICAL: MongoDB Cluster Connection Failure:', err));