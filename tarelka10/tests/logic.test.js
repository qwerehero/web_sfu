import { filterRecipes, dayTotals, weekAverage, kcalPercent, shoppingList, parseIngredients, formatIngredients, stats } from "../src/logic";

const recipes = [
  { id: 1, title: "Овсянка", meal: "Завтрак", kcal: 300, protein: 10, fat: 5, carbs: 50, minutes: 10, ingredients: [{ name: "Яйцо", qty: 1, unit: "шт" }, { name: "Молоко", qty: 100, unit: "мл" }] },
  { id: 2, title: "Омлет", meal: "Завтрак", kcal: 250, protein: 18, fat: 20, carbs: 4, minutes: 15, ingredients: [{ name: "яйцо", qty: 2, unit: "шт" }] },
  { id: 3, title: "Борщ", meal: "Обед", kcal: 340, protein: 14, fat: 12, carbs: 40, minutes: 90, ingredients: [] },
];
const plan = [
  { id: 1, userId: 2, day: 0, meal: "Завтрак", recipeId: 1 },
  { id: 2, userId: 2, day: 0, meal: "Завтрак", recipeId: 2 },
  { id: 3, userId: 2, day: 1, meal: "Обед", recipeId: 3 },
];

test("фильтр по приёму пищи", () => expect(filterRecipes(recipes, { meal: "Обед" })).toHaveLength(1));
test("поиск без учёта регистра", () => expect(filterRecipes(recipes, { q: "БОРЩ" })[0].id).toBe(3));
test("ограничение по калориям", () => expect(filterRecipes(recipes, { maxKcal: 300 }).map(r => r.id)).toEqual([1, 2]));
test("сортировка: сначала лёгкие", () => expect(filterRecipes(recipes, { sort: "kcalAsc" })[0].id).toBe(2));
test("итоги за день", () => expect(dayTotals(plan, recipes, 0)).toEqual({ kcal: 550, protein: 28, fat: 25, carbs: 54 }));
test("средняя калорийность по дням плана", () => expect(weekAverage(plan, recipes)).toBe(445));
test("проценты нормы не больше 100", () => { expect(kcalPercent(1000, 2000)).toBe(50); expect(kcalPercent(3000, 2000)).toBe(100); });
test("список покупок складывает одинаковые продукты", () => {
  const list = shoppingList(plan, recipes);
  expect(list.find(i => i.name.toLowerCase() === "яйцо").qty).toBe(3);
  expect(list).toHaveLength(2);
});
test("разбор и вывод ингредиентов", () => {
  const items = parseIngredients("Яйцо, 3, шт\n\nМолоко, 50, мл");
  expect(items).toEqual([{ name: "Яйцо", qty: 3, unit: "шт" }, { name: "Молоко", qty: 50, unit: "мл" }]);
  expect(parseIngredients(formatIngredients(items))).toEqual(items);
});
test("статистика и популярные рецепты", () => {
  const s = stats([{}, {}], recipes, [...plan, { id: 4, userId: 2, day: 2, meal: "Обед", recipeId: 3 }]);
  expect(s).toMatchObject({ users: 2, recipes: 3, planned: 4, avgKcal: 297 });
  expect(s.top[0]).toEqual({ title: "Борщ", count: 2 });
});
