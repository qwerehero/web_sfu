import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

const ICONS = {
  recipes: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  plan: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z",
  profile: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  login: "M10 17l5-5-5-5M15 12H3M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4",
  register: "M12 5v14M5 12h14",
  admin: "M4 20h4l10-10-4-4L4 16v4zM13 7l4 4",
};
const Icon = ({ name }) => (
  <svg className="ico" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>
);

export default function Header() {
  const { me, logout } = useApp();
  const tabs = [["recipes", "Рецепты"]];
  if (!me) tabs.push(["login", "Войти"], ["register", "Регистрация"]);
  else {
    tabs.push(["plan", "Мой план"], ["profile", "Профиль"]);
    if (me.role === "admin") tabs.push(["admin", "Редакция"]);
  }
  return (
    <>
      <header>
        <div className="bar">
          <div className="logo"><span className="plate" />Тарелка</div>
          <nav className="top-nav">
            {tabs.map(([k, t]) => <NavLink key={k} to={"/" + k} className={({ isActive }) => "btn" + (isActive ? " on" : "")}>{t}</NavLink>)}
            {me && <button onClick={logout}>Выйти</button>}
          </nav>
          {me && <button className="mini logout-m" onClick={logout}>Выйти</button>}
        </div>
      </header>
      <nav className="tabbar" aria-label="Основное меню">
        {tabs.map(([k, t]) => (
          <NavLink key={k} to={"/" + k} className={({ isActive }) => "tab" + (isActive ? " active" : "")}>
            <Icon name={k} /><span>{t === "Регистрация" ? "Создать" : t}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
