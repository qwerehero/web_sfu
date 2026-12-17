import { useState } from "react";
import { useApp } from "../context/AppContext";
import { MEALS, stats, parseIngredients, formatIngredients } from "../logic";

export default function AdminPage() {
  const { me, users, setUsers, recipes, setRecipes, plan, setPlan, notify } = useApp();
  const [tab, setTab] = useState("stats");
  const blank = { title: "", meal: MEALS[0], kcal: "", protein: "", fat: "", carbs: "", minutes: "", ingredients: "", steps: "" };
  const [n, setN] = useState(blank);
  const [edit, setEdit] = useState(null);
  const st = stats(users, recipes, plan);
  const upd = (id, p) => setUsers(users.map(u => (u.id === id ? { ...u, ...p } : u)));
  const num = k => <input type="number" min="0" value={n[k]} onChange={e => setN({ ...n, [k]: e.target.value })} required />;
  const delUser = id => {
    if (id === me.id) return notify("Себя удалить нельзя");
    if (!confirm("Удалить пользователя вместе с его планом?")) return;
    setUsers(users.filter(u => u.id !== id));
    setPlan(plan.filter(p => p.userId !== id));
  };
  const saveRecipe = e => {
    e.preventDefault();
    const r = { title: n.title.trim(), meal: n.meal, kcal: +n.kcal, protein: +n.protein, fat: +n.fat, carbs: +n.carbs, minutes: +n.minutes, ingredients: parseIngredients(n.ingredients), steps: n.steps.trim() };
    setRecipes(edit ? recipes.map(x => (x.id === edit ? { ...x, ...r } : x)) : [...recipes, { ...r, id: Date.now() }]);
    notify(edit ? "Рецепт обновлён" : "Рецепт добавлен");
    setN(blank); setEdit(null);
  };
  const delRecipe = id => { setRecipes(recipes.filter(r => r.id !== id)); setPlan(plan.filter(p => p.recipeId !== id)); };
  return (
    <>
      <h1>Редакция</h1>
      <div className="row filters">
        {[["stats", "Обзор"], ["recipes", "Рецепты"], ["users", "Пользователи"]].map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>)}
      </div>
      {tab === "stats" && (
        <>
          <div className="stats">
            {[["Пользователей", st.users], ["Рецептов", st.recipes], ["Блюд в планах", st.planned], ["Средняя калорийность", st.avgKcal + " ккал"]].map(([t, v]) => <div className="stat" key={t}><span className="muted">{t}</span><b>{v}</b></div>)}
          </div>
          <div className="panel"><h3>Что планируют чаще всего</h3>
            {!st.top.length && <p className="muted">Пока никто ничего не запланировал.</p>}
            {st.top.map((t, i) => <div key={t.title} className="row between top"><span>{i + 1}. {t.title}</span><b>{t.count}</b></div>)}
          </div>
        </>
      )}
      {tab === "recipes" && (
        <div className="two">
          <form onSubmit={saveRecipe}>
            <h3>{edit ? "Правка рецепта" : "Новый рецепт"}</h3>
            <label>Название<input value={n.title} onChange={e => setN({ ...n, title: e.target.value })} required /></label>
            <label>Приём пищи<select value={n.meal} onChange={e => setN({ ...n, meal: e.target.value })}>{MEALS.map(m => <option key={m}>{m}</option>)}</select></label>
            <div className="row"><label style={{ flex: 1 }}>Ккал{num("kcal")}</label><label style={{ flex: 1 }}>Минут{num("minutes")}</label></div>
            <div className="row"><label style={{ flex: 1 }}>Белки{num("protein")}</label><label style={{ flex: 1 }}>Жиры{num("fat")}</label><label style={{ flex: 1 }}>Углеводы{num("carbs")}</label></div>
            <label>Ингредиенты (по одному в строке: название, количество, единица)<textarea rows="4" placeholder={"Яйцо, 3, шт\nМолоко, 50, мл"} value={n.ingredients} onChange={e => setN({ ...n, ingredients: e.target.value })} required /></label>
            <label>Как готовить<textarea rows="3" value={n.steps} onChange={e => setN({ ...n, steps: e.target.value })} required /></label>
            <div className="row"><button className="p">{edit ? "Сохранить" : "Добавить"}</button>{edit && <button type="button" onClick={() => { setEdit(null); setN(blank); }}>Отмена</button>}</div>
          </form>
          <div>
            <h3>Все рецепты ({recipes.length})</h3>
            {recipes.map(r => (
              <div key={r.id} className="row between" style={{ marginBottom: 6 }}>
                <span>{r.title} <span className="muted">· {r.meal}</span></span>
                <span className="row"><button className="mini" onClick={() => { setEdit(r.id); setN({ ...r, kcal: String(r.kcal), protein: String(r.protein), fat: String(r.fat), carbs: String(r.carbs), minutes: String(r.minutes), ingredients: formatIngredients(r.ingredients) }); }}>Править</button><button className="mini x" onClick={() => delRecipe(r.id)}>✕</button></span>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === "users" && (
        <div className="panel scroll"><table>
          <thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th></th></tr></thead>
          <tbody>{users.map(u => (
            <tr key={u.id}>
              <td><input value={u.name} onChange={e => upd(u.id, { name: e.target.value })} /></td>
              <td><input value={u.email} onChange={e => upd(u.id, { email: e.target.value })} /></td>
              <td><select value={u.role} onChange={e => upd(u.id, { role: e.target.value })}><option value="user">пользователь</option><option value="admin">редактор</option></select></td>
              <td><button className="danger" onClick={() => delUser(u.id)}>Удалить</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
