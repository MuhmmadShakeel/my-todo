import { createTodo,deleteTodos,getTodos,updateTodos} from "../controller/Todocontroller.js";
import express from 'express'
const todorouter=express.Router()
todorouter.post('/create-todo',createTodo)
todorouter.post('/get-todo',getTodos)
todorouter.put('/update-todo/:id',updateTodos)
todorouter.delete('/delete-todo/:id',deleteTodos )
export default  todorouter