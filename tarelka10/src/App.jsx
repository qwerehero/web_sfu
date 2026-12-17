import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext";
import Header from "./components/Header";
import Protected from "./components/Protected";
import RecipesPage from "./pages/RecipesPage";
import AuthPage from "./pages/AuthPage";
import PlanPage from "./pages/PlanPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  const { toast } = useApp();
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/recipes" replace />} />
          <Route path="/recipes" element={<RecipesPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/plan" element={<Protected><PlanPage /></Protected>} />
          <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
          <Route path="/admin" element={<Protected admin><AdminPage /></Protected>} />
          <Route path="*" element={<Navigate to="/recipes" replace />} />
        </Routes>
      </main>
      <footer className="foot">© 2026 Тарелка · Планировщик питания на неделю · Калорийность блюд указана приблизительно</footer>
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
