import { configureStore } from '@reduxjs/toolkit';
import { saveToLocalStorage, loadFromLocalStorage } from '../libs/localStorage';
import userReducer from './reducer/userReducer';
import todoReducer from './reducer/todoReducer';


const todosMiddleware = ({ getState }: any) => (next: any) => (action: any) => {
  const result = next(action);
  //check if the action is related to todos to prevent unnecessary saves
  if (!action.type.startsWith('todos/')) {
    return result;
  }
  const state = getState();
  saveToLocalStorage('todos', state.todos);
  return result;
}

const preloadedTodos = loadFromLocalStorage('todos') || [];


const store = configureStore({
    reducer: {
    users: userReducer,
    todos: todoReducer,
  },
  preloadedState: {
    todos: preloadedTodos || { todos: [] },
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todosMiddleware),
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;