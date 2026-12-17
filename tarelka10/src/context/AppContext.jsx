import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { load, save } from "../storage";
import { USERS, RECIPES, PLAN } from "../data/seed";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export const useGo = () => {
  const navigate = useNavigate();
  return p => { navigate("/" + p); window.scrollTo(0, 0); };
};

export function AppProvider({ children }) {
  const go = useGo();
  const [users, setU] = useState(() => load("tl_users", USERS));
  const [recipes, setR] = useState(() => load("tl_recipes", RECIPES));
  const [plan, setP] = useState(() => load("tl_plan", PLAN));
  const [meId, setMeId] = useState(() => load("tl_session", null));
  const [toast, setToast] = useState("");
  const setUsers = v => { setU(v); save("tl_users", v); };
  const setRecipes = v => { setR(v); save("tl_recipes", v); };
  const setPlan = v => { setP(v); save("tl_plan", v); };
  const me = users.find(u => u.id === meId) || null;
  const notify = m => { setToast(m); setTimeout(() => setToast(""), 2400); };
  const login = u => { setMeId(u.id); save("tl_session", u.id); notify("Рады видеть вас, " + u.name.split(" ")[0] + "!"); go("recipes"); };
  const logout = () => { setMeId(null); save("tl_session", null); go("recipes"); };
  const addToPlan = (recipe, day, meal) => {
    if (!me) { notify("Войдите, чтобы составить план"); go("login"); return false; }
    if (plan.some(p => p.userId === me.id && p.day === day && p.meal === meal && p.recipeId === recipe.id)) { notify("Это блюдо уже есть в плане"); return false; }
    setPlan([...plan, { id: Date.now(), userId: me.id, day, meal, recipeId: recipe.id }]);
    notify("«" + recipe.title + "» добавлено в план");
    return true;
  };
  const removeFromPlan = id => setPlan(plan.filter(p => p.id !== id));
  return (
    <Ctx.Provider value={{ users, setUsers, recipes, setRecipes, plan, setPlan, me, toast, notify, login, logout, addToPlan, removeFromPlan }}>
      {children}
    </Ctx.Provider>
  );
}
