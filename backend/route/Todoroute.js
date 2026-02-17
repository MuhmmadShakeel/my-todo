import express from "express";
import {
  createTodo,
  deleteTodos,
  getTodos,
  updateTodos,
} from "../controller/Todocontroller.js";

const todorouter = express.Router();

todorouter.post("/create-todo", createTodo);
todorouter.get("/get-todo", getTodos);
todorouter.put("/update-todo/:id", updateTodos);
todorouter.delete("/delete-todo/:id", deleteTodos);

export default todorouter;
