import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import ProductCalculator from "./task1/ProductCalculator.jsx";
import AppComponent from "./task2/AppComponent.jsx";
import PostsApp from "./task3/PostsApp.jsx";

// Главная оболочка: меню для переключения между тремя заданиями
export default function App() {
  return (
    <div className="page">
      <nav className="main-nav">
        <NavLink to="/task1">Задание 1. Калькулятор</NavLink>
        <NavLink to="/task2">Задание 2. Посты</NavLink>
        <NavLink to="/task3">Задание 3. Посты со страницами</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/task1" replace />} />
        <Route path="/task1" element={<ProductCalculator />} />
        <Route path="/task2" element={<AppComponent />} />
        <Route path="/task3/*" element={<PostsApp />} />
        <Route path="*" element={<p>Страница не найдена</p>} />
      </Routes>
    </div>
  );
}
