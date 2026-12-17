import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";
import RecipeCard from "../components/RecipeCard";
import { MEALS, DAYS, filterRecipes } from "../logic";

export default function RecipesPage() {
  const { recipes, me, addToPlan } = useApp();
  const go = useGo();
  const [f, setF] = useState({ q: "", meal: "Все", sort: "", maxKcal: 0 });
  const [sel, setSel] = useState(null);
  const [pick, setPick] = useState({ day: 0, meal: "Завтрак" });
  const list = filterRecipes(recipes, f);
  const open = r => { setSel(r); setPick({ day: 0, meal: r.meal }); };
  return (
    <>
      <section className="hero">
        <div>
          <h1>Что мы будем есть на этой неделе?</h1>
          <p>Выберите рецепты, расставьте их по дням — «Тарелка» посчитает калории и соберёт список покупок. Без таблиц и блокнотов.</p>
          <input className="hero-search" placeholder="Найти рецепт, например «гречка»" value={f.q} onChange={e => setF({ ...f, q: e.target.value })} />
          {!me && <div className="row"><button className="p" onClick={() => go("register")}>Составить свой план</button><button onClick={() => go("login")}>У меня есть аккаунт</button></div>}
        </div>
        <div className="hero-plate" aria-hidden="true" />
      </section>
      {!me && (
        <ol className="steps">
          <li><b>Выбираете блюда</b><span>В каталоге есть завтраки, обеды, ужины и перекусы с КБЖУ.</span></li>
          <li><b>Раскладываете по дням</b><span>План на неделю с суммой калорий за каждый день.</span></li>
          <li><b>Идёте в магазин</b><span>Список продуктов складывается сам и не дублирует одинаковое.</span></li>
        </ol>
      )}
      <h2>Рецепты</h2>
      <div className="row filters">
        {["Все", ...MEALS].map(m => <button key={m} className={"chip" + (f.meal === m ? " on" : "")} onClick={() => setF({ ...f, meal: m })}>{m}</button>)}
      </div>
      <div className="row filters">
        <select value={f.maxKcal} onChange={e => setF({ ...f, maxKcal: Number(e.target.value) })}>
          <option value={0}>Любая калорийность</option><option value={300}>до 300 ккал</option><option value={450}>до 450 ккал</option><option value={600}>до 600 ккал</option>
        </select>
        <select value={f.sort} onChange={e => setF({ ...f, sort: e.target.value })}>
          <option value="">Как в каталоге</option><option value="kcalAsc">Сначала лёгкие</option><option value="kcalDesc">Сначала сытные</option><option value="time">Сначала быстрые</option><option value="protein">Больше белка</option>
        </select>
        <span className="muted">Найдено: {list.length}</span>
      </div>
      <div className="grid">{list.map(r => <RecipeCard key={r.id} recipe={r} onClick={() => open(r)} />)}</div>
      {!list.length && <p className="muted">По таким условиям ничего нет. Попробуйте убрать фильтр.</p>}
      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div className="dialog" onClick={e => e.stopPropagation()}>
            <div className={"tag tag-" + sel.meal}>{sel.meal}</div>
            <h2>{sel.title}</h2>
            <p className="muted">{sel.kcal} ккал · Б {sel.protein} г · Ж {sel.fat} г · У {sel.carbs} г · {sel.minutes} мин</p>
            <h3>Что понадобится</h3>
            <ul className="ingr">{sel.ingredients.map(i => <li key={i.name}>{i.name} <span className="muted">— {i.qty} {i.unit}</span></li>)}</ul>
            <h3>Как готовить</h3>
            <p>{sel.steps}</p>
            <div className="row add">
              <select value={pick.day} onChange={e => setPick({ ...pick, day: Number(e.target.value) })}>{DAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}</select>
              <select value={pick.meal} onChange={e => setPick({ ...pick, meal: e.target.value })}>{MEALS.map(m => <option key={m}>{m}</option>)}</select>
              <button className="p" onClick={() => { if (addToPlan(sel, pick.day, pick.meal)) setSel(null); }}>В план</button>
              <button onClick={() => setSel(null)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
