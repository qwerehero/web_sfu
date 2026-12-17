import { useState } from "react";
import { useApp } from "../context/AppContext";
import { DEFAULT_GOAL, weekAverage } from "../logic";

export default function ProfilePage() {
  const { me, users, setUsers, recipes, plan, notify } = useApp();
  const [f, setF] = useState({ name: me.name, email: me.email, about: me.about || "", goal: String(me.goal || DEFAULT_GOAL), password: "" });
  const [err, setErr] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const mine = plan.filter(p => p.userId === me.id);
  const avg = weekAverage(mine, recipes);
  const submit = e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    const goal = Number(f.goal);
    if (users.some(u => u.email === email && u.id !== me.id)) return setErr("Этот email уже занят");
    if (goal < 1000 || goal > 5000) return setErr("Норма калорий — от 1000 до 5000");
    if (f.password && f.password.length < 6) return setErr("Пароль — минимум 6 символов");
    setUsers(users.map(u => (u.id === me.id ? { ...u, name: f.name.trim(), email, about: f.about, goal, password: f.password || u.password } : u)));
    setErr(""); setF({ ...f, password: "" }); notify("Профиль сохранён");
  };
  return (
    <div className="two">
      <div className="panel">
        <h1>{me.name}</h1>
        <p className="muted">{me.role === "admin" ? "Редактор рецептов" : "Участник сервиса"} · {me.email}</p>
        <div className="stats">
          <div className="stat"><span className="muted">Блюд в плане</span><b>{mine.length}</b></div>
          <div className="stat"><span className="muted">В среднем в день</span><b>{avg || "—"}</b></div>
          <div className="stat"><span className="muted">Ваша норма</span><b>{me.goal || DEFAULT_GOAL}</b></div>
        </div>
        <p className="muted small">Калорийность блюд указана приблизительно и не заменяет консультацию врача.</p>
      </div>
      <form onSubmit={submit}>
        <h3>Мои данные</h3>
        <label>Имя<input value={f.name} onChange={set("name")} required /></label>
        <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
        <label>Норма калорий в день<input type="number" value={f.goal} onChange={set("goal")} required /></label>
        <label>О себе<textarea rows="3" value={f.about} onChange={set("about")} /></label>
        <label>Новый пароль (если хотите сменить)<input type="password" value={f.password} onChange={set("password")} /></label>
        {err && <div className="err">{err}</div>}
        <button className="p">Сохранить</button>
      </form>
    </div>
  );
}
