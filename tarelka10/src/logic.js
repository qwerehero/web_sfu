export const MEALS = ["Завтрак", "Обед", "Ужин", "Перекус"];
export const DAYS = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
export const DEFAULT_GOAL = 2000;

export const filterRecipes = (list, { q = "", meal = "Все", sort = "", maxKcal = 0 } = {}) => {
  const s = q.trim().toLowerCase();
  const r = list.filter(x => (meal === "Все" || x.meal === meal) && x.title.toLowerCase().includes(s) && (!maxKcal || x.kcal <= maxKcal));
  const by = { kcalAsc: (a, b) => a.kcal - b.kcal, kcalDesc: (a, b) => b.kcal - a.kcal, time: (a, b) => a.minutes - b.minutes, protein: (a, b) => b.protein - a.protein };
  return by[sort] ? [...r].sort(by[sort]) : r;
};

export const dayTotals = (entries, recipes, day) =>
  entries.filter(e => e.day === day).reduce((t, e) => {
    const r = recipes.find(x => x.id === e.recipeId);
    return r ? { kcal: t.kcal + r.kcal, protein: t.protein + r.protein, fat: t.fat + r.fat, carbs: t.carbs + r.carbs } : t;
  }, { kcal: 0, protein: 0, fat: 0, carbs: 0 });

export const weekAverage = (entries, recipes) => {
  const days = [...new Set(entries.map(e => e.day))];
  return days.length ? Math.round(days.reduce((s, d) => s + dayTotals(entries, recipes, d).kcal, 0) / days.length) : 0;
};

export const kcalPercent = (kcal, goal = DEFAULT_GOAL) => Math.min(100, Math.round((kcal / goal) * 100));

export const shoppingList = (entries, recipes) => {
  const map = {};
  entries.forEach(e => {
    const r = recipes.find(x => x.id === e.recipeId);
    (r?.ingredients || []).forEach(i => {
      const key = i.name.toLowerCase() + "|" + i.unit;
      map[key] = map[key] || { name: i.name, unit: i.unit, qty: 0 };
      map[key].qty += i.qty;
    });
  });
  return Object.values(map).map(i => ({ ...i, qty: Math.round(i.qty * 10) / 10 })).sort((a, b) => a.name.localeCompare(b.name, "ru"));
};

export const parseIngredients = text =>
  text.split("\n").map(l => l.trim()).filter(Boolean).map(l => {
    const [name, qty, unit = ""] = l.split(",").map(x => x.trim());
    return { name, qty: Number(qty) || 0, unit };
  }).filter(i => i.name);
export const formatIngredients = list => list.map(i => [i.name, i.qty, i.unit].join(", ")).join("\n");

export const stats = (users, recipes, plan) => {
  const count = {};
  plan.forEach(p => { count[p.recipeId] = (count[p.recipeId] || 0) + 1; });
  const top = Object.entries(count).map(([id, n]) => ({ title: recipes.find(r => r.id === Number(id))?.title, count: n })).filter(x => x.title).sort((a, b) => b.count - a.count).slice(0, 3);
  return { users: users.length, recipes: recipes.length, planned: plan.length, avgKcal: recipes.length ? Math.round(recipes.reduce((s, r) => s + r.kcal, 0) / recipes.length) : 0, top };
};
