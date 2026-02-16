import Todo from "../model/Todomodel.js";
export const createTodo = async (req, res) => {
    const { text,compelted } = req.body;  

    try {
        if (!text) {
            return res.status(400).json({ message: "Text field is required" });
        }
         const newTodo = new Todo({ text,compelted });
        await newTodo.save();
        res.status(201).json({ message: "Todo created successfully", todo: newTodo });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

export const getTodos=async(req,res)=>{
    const todos=await Todo.find({})
    if(!todos){
        return res.status(400).json({message:"No Any Todo Found"})
    }
    return res.status(200).json({message:"the todos found here",todos})
}


export const updateTodos = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      req.body,              
      { new: true }          
    );

    if (!updatedTodo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    return res.status(200).json({
      message: "Todo updated successfully",
      updatedTodo
    });

  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
};


export const deleteTodos=async(req,res)=>{
    const {id}=req.params
    const deletedUser=await Todo.findByIdAndDelete({_id:id})
    try {
        if(!deleteTodos){
            return res.status(402).json({message:"this todo not found"})
        }
        return res.status(200).json({message:"the todo deleted successfully"})
    } catch (error) {
       return res.status(500).json({error:"internal server error"})
    }
}
