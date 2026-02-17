import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const todoApi = createApi({
  reducerPath: "todoApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/todo",
  }),

  tagTypes: ["Todos"],

  endpoints: (builder) => ({
    getTodos: builder.query({
      query: () => "/get-todo",

      transformResponse: (response) => response?.data || [],

      providesTags: (result) =>
        result
          ? [
              ...result.map((todo) => ({
                type: "Todos",
                id: todo._id,
              })),
              { type: "Todos", id: "LIST" },
            ]
          : [{ type: "Todos", id: "LIST" }],
    }),

    addTodo: builder.mutation({
      query: (text) => ({
        url: "/create-todo",
        method: "POST",
        body: { text },
      }),
      invalidatesTags: [{ type: "Todos", id: "LIST" }],
    }),

    updateTodo: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `/update-todo/${id}`,
        method: "PUT",
        body: rest,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Todos", id: arg.id },
      ],
    }),

    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/delete-todo/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Todos", id: "LIST" }],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todoApi;

export default todoApi;
