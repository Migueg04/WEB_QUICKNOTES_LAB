import { configureStore } from "@reduxjs/toolkit";
import TaskReducer from "./slices/TasksSlice";

export const store = configureStore({
  reducer: {
    task: TaskReducer,
  },
});