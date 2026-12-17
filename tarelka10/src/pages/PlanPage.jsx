import { useState } from "react";
import { useApp } from "../context/AppContext";
import { MEALS, DAYS, DEFAULT_GOAL, dayTotals, kcalPercent, shoppingList } from "../logic";

export default function PlanPage() {
  const { me, recipes, plan, setPlan, addToPlan, removeFromPlan } = useApp();
  const [tab, setTab] = useState("week");
  const [add, setAdd] = useState(null);
  const [all, setAll] = useState(false);
  const [done, setDone] = useState({});
  const mine = plan.filter(p => p.userId === me.id);
  const goal = me.goal || DEFAULT_GOAL;
  const list = shoppingList(mine, recipes);
  const clear = () => { if (confirm("Очистить весь план на неделю?")) setPlan(plan.filter(p => p.userId !== me.id)); };
  return (
    <>
      <div className="row between">
        <h1>Мой план на неделю</h1>
        <div className="row">
          <button className={tab === "week" ? "on" : ""} onClick={() => setTab("week")}>Неделя</button>
          <button className={tab === "shop" ? "on" : ""} onClick={() => setTab("shop")}>Список покупок ({list.length})</button>
        </div>
      </div>
      {tab === "week" && (
        <>
          {!mine.length && <p className="muted">План пока пуст. Нажмите «+ добавить» в нужном дне или выберите рецепт в каталоге.</p>}
          <div className="week">
            {DAYS.map((d, i) => {
              const t = dayTotals(mine, recipes, i);
              return (
                <div className="day" key={d}>
                  <div className="row between"><h3>{d}</h3><span className={"kc" + (t.kcal > goal ? " over" : "")}>{t.kcal} / {goal}</span></div>
                  <div className="meter"><i className={t.kcal > goal ? "over" : ""} style={{ width: kcalPercent(t.kcal, goal) + "%" }} /></div>
                  <p className="muted small">Б {t.protein} · Ж {t.fat} · У {t.carbs} г</p>
                  {MEALS.map(m => (
                    <div className="slot" key={m}>
                      <div className="row between"><b>{m}</b><button className="mini" onClick={() => { setAdd({ day: i, meal: m }); setAll(false); }}>+ добавить</button></div>
                      {mine.filter(p => p.day === i && p.meal === m).map(p => {
                        const r = recipes.find(x => x.id === p.recipeId);
                        return r && <div className="item row between" key={p.id}><span>{r.title} <span className="muted">{r.kcal}</span></span><button className="mini x" onClick={() => removeFromPlan(p.id)} title="Убрать">✕</button></div>;
                      })}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
          {mine.length > 0 && <p><button className="danger" onClick={clear}>Очистить неделю</button></p>}
        </>
      )}
      {tab === "shop" && (
        <div className="panel">
          <h3>Что купить</h3>
          {!list.length && <p className="muted">Список появится, когда вы добавите блюда в план.</p>}
          {list.map(i => {
            const k = i.name + i.unit;
            return <label key={k} className={"buy" + (done[k] ? " done" : "")}><input type="checkbox" checked={!!done[k]} onChange={() => setDone({ ...done, [k]: !done[k] })} /> {i.name} <span className="muted">— {i.qty} {i.unit}</span></label>;
          })}
        </div>
      )}
      {add && (
        <div className="modal" onClick={() => setAdd(null)}>
          <div className="dialog" onClick={e => e.stopPropagation()}>
            <h2>{DAYS[add.day]}: {add.meal.toLowerCase()}</h2>
            <label className="check"><input type="checkbox" checked={all} onChange={e => setAll(e.target.checked)} /> Показать рецепты на любой приём пищи</label>
            <div className="pick">
              {recipes.filter(r => all || r.meal === add.meal).map(r => (
                <button key={r.id} onClick={() => { addToPlan(r, add.day, add.meal); setAdd(null); }}><b>{r.title}</b><span className="muted">{r.kcal} ккал · {r.minutes} мин</span></button>
              ))}
            </div>
            <button onClick={() => setAdd(null)}>Закрыть</button>
          </div>
        </div>
      )}
    </>
  );
}
