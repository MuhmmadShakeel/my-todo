import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import router from './route/userroute.js';
import todorouter from './route/Todoroute.js';
import cors from 'cors';
dotenv.config();
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
mongoose.connect(MONGO_URI).then(() => {
  console.log('Connected to MongoDB successfully');
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});
app.use('/api/user', router);
app.use('/api/todo',todorouter);   

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 