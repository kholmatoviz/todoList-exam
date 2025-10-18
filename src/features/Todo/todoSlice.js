import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";


const data = localStorage.getItem("Todos");

const initialState = {
  todoList: data ? JSON.parse(data) : [],
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, { payload }) => {
      state.todoList.push({ id: uuidv4(), text: payload });
      localStorage.setItem("Todos", JSON.stringify(state.todoList));
    },
    editTodo: (state, { payload }) => {
      const { id, text } = payload;
      state.todoList = state.todoList.map((todo) =>
        todo.id === id ? { ...todo, text } : todo
      );
      localStorage.setItem("Todos", JSON.stringify(state.todoList));
    },
    deleteTodo: (state, { payload }) => {
      state.todoList = state.todoList.filter((todo) => todo.id !== payload);
      localStorage.setItem("Todos", JSON.stringify(state.todoList));
    },
  },
});

export const { addTodo, deleteTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;
