export default function RecipeCard({ recipe: r, onClick, extra }) {
  return (
    <div className={"recipe" + (onClick ? " click" : "")} onClick={onClick}>
      <div className={"tag tag-" + r.meal}>{r.meal}</div>
      <h3>{r.title}</h3>
      <div className="kcal"><b>{r.kcal}</b> ккал <span className="muted">· {r.minutes} мин</span></div>
      <div className="macros"><span>Б {r.protein}</span><span>Ж {r.fat}</span><span>У {r.carbs}</span></div>
      {extra}
    </div>
  );
}
