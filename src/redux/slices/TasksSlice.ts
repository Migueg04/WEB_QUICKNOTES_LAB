import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Note, NotesState } from "../../types/note.types";

const initialState: NotesState = {
  tasksList: [],
};

const TasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Note>) => {
      state.tasksList.push(action.payload);
    },
    deleteTask: (state, action: PayloadAction<number>) => {
      state.tasksList = state.tasksList.filter(
        (task) => task.id !== action.payload
      );
    },
  },
});

export const { addTask, deleteTask } = TasksSlice.actions;
export default TasksSlice.reducer;