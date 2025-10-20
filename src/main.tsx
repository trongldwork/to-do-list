import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import store from "./store/store.ts";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router";
import { UserListPage } from "./pages/UserListPage.tsx";
import { TodoPage } from "./pages/TodoPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/users" element={<UserListPage />} />
        <Route path="/todos" element={<TodoPage />} />
      </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
