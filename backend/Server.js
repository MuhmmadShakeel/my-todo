import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import router from './route/userroute.js';
dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todoapp';
mongoose.connect(MONGO_URI).then(() => {
  console.log('Connected to MongoDB successfully');
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});
app.use('/api/user', router);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});