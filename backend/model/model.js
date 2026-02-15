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
const Todo = mongoose.model("todo", todoSchema);
export default Todo;