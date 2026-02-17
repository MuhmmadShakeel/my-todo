import { configureStore } from "@reduxjs/toolkit";
import authApi from "../api/Userapi.js";
import todoApi from "../api/TodoApi.js";
export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [todoApi.reducerPath]: todoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, todoApi.middleware),
});
