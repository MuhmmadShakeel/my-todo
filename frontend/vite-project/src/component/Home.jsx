import React, { useState } from "react";
import {
  useAddTodoMutation,
  useGetTodosQuery,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} from "../redux/api/TodoApi";

function Home() {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const {
    data: todos = [],
    isLoading,
    isError,
    error,
  } = useGetTodosQuery();

  const [addTodo, { isLoading: isAdding }] = useAddTodoMutation();
  const [updateTodo, { isLoading: isUpdating }] = useUpdateTodoMutation();
  const [deleteTodo, { isLoading: isDeleting }] = useDeleteTodoMutation();

  const isProcessing = isAdding || isUpdating || isDeleting;


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    try {
      if (editId) {
        await updateTodo({ id: editId, text: input }).unwrap();
        setEditId(null);
      } else {
        await addTodo(input).unwrap();
      }

      setInput("");
    } catch (err) {
      alert(err?.data?.message || "Something went wrong");
    }
  };

  /* ===============================
        EDIT HANDLER
  =============================== */
  const handleEdit = (todo) => {
    setInput(todo.text);
    setEditId(todo._id);
  };

  /* ===============================
        DELETE HANDLER
  =============================== */
  const handleDelete = async (id) => {
    try {
      await deleteTodo(id).unwrap();
    } catch (err) {
      alert(err?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-xl p-8 rounded-3xl shadow-2xl">
        
        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          🚀 Todo Manager
        </h2>

        {/* ================= FORM ================= */}
        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your todo..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
          />

          <button
            type="submit"
            disabled={isProcessing}
            className={`px-6 py-3 rounded-xl text-white font-medium transition ${
              editId
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-indigo-600 hover:bg-indigo-700"
            } disabled:opacity-50`}
          >
            {editId
              ? isUpdating
                ? "Updating..."
                : "Update"
              : isAdding
              ? "Adding..."
              : "Add"}
          </button>
        </form>

        {isLoading && (
          <p className="text-center text-gray-500 animate-pulse">
            Loading todos...
          </p>
        )}

        {isError && (
          <p className="text-center text-red-500">
            {error?.data?.message || "Something went wrong."}
          </p>
        )}

        {/* ================= TODO LIST ================= */}
        <ul className="space-y-4 max-h-80 overflow-y-auto pr-2">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex justify-between items-center bg-gray-50 px-5 py-4 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-700 font-medium">
                {todo.text}
              </span>

              <div className="flex gap-4">
                <button
                  onClick={() => handleEdit(todo)}
                  className="text-yellow-500 hover:text-yellow-700 font-medium transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(todo._id)}
                  className="text-red-500 hover:text-red-700 font-medium transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* ================= EMPTY STATE ================= */}
        {!isLoading && todos.length === 0 && (
          <p className="text-center text-gray-400 mt-6">
            No todos yet. Add one to get started!
          </p>
        )}
      </div>
    </div>
  );
}

export default Home;
