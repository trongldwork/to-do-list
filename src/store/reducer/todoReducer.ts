import { createSlice } from "@reduxjs/toolkit";
import type { TodoItem, TodoState } from "../../types/Todo";

const todoSlice = createSlice({
  name: "todos",
    initialState: {
    todos: [],
  } as TodoState,
  reducers: {
    addTodo: (state, action: { payload: TodoItem }) => {
      state.todos.push(action.payload);
    },
    removeTodo: (state, action: { payload: number }) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    },
    toggleTodoCompletion: (state, action: { payload: number }) => {
      const todo = state.todos.find(todo => todo.id === action.payload);
        if (todo) {
        todo.completed = !todo.completed;
        }
    },
  },
});

export const { addTodo, removeTodo, toggleTodoCompletion } = todoSlice.actions;
export default todoSlice.reducer;