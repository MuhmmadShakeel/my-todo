import mongoose from "mongoose";
const todoSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{  
        type: String,
        required: true,
    }
});
const User= mongoose.model("user", todoSchema);
export default User;