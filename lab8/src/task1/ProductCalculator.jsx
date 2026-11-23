import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { makeId } from "../utils.js";

const rub = (n) =>
  n.toLocaleString("ru-RU", { style: "currency", currency: "RUB" });

const EMPTY = { name: "", price: "", quantity: "" };

// Проверка полей: возвращает объект с текстами ошибок (пустой — ошибок нет)
function validate({ name, price, quantity }) {
  const errors = {};

  if (name.trim() === "") errors.name = "Введите название";
  else if (name.trim().length > 50) errors.name = "Не больше 50 символов";

  const p = Number(String(price).replace(",", "."));
  if (String(price).trim() === "") errors.price = "Введите цену";
  else if (Number.isNaN(p) || p <= 0) errors.price = "Цена — число больше 0";
  else if (p > 1000000) errors.price = "Цена слишком большая";

  const q = Number(quantity);
  if (String(quantity).trim() === "") errors.quantity = "Введите количество";
  else if (!Number.isInteger(q) || q < 1) errors.quantity = "Целое число от 1";
  else if (q > 10000) errors.quantity = "Не больше 10000";

  return errors;
}

// Из строк формы делаем нормальный объект
function toProduct(fields) {
  return {
    name: fields.name.trim(),
    price: Number(String(fields.price).replace(",", ".")),
    quantity: Number(fields.quantity),
  };
}

export default function ProductCalculator() {
  const [products, setProducts] = useLocalStorage("lab8-products", []);

  // форма добавления
  const [form, setForm] = useState(EMPTY);
  const [formErrors, setFormErrors] = useState({});

  // редактирование строки
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState(EMPTY);
  const [draftErrors, setDraftErrors] = useState({});

  function handleFormChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleAdd(event) {
    event.preventDefault();
    const errors = validate(form);
    setFormErrors(errors);
    if (Object.keys(errors).length) return;

    setProducts([...products, { id: makeId(), ...toProduct(form) }]);
    setForm(EMPTY);
  }

  function handleDelete(id) {
    setProducts(products.filter((p) => p.id !== id));
    if (id === editId) setEditId(null);
  }

  function startEdit(product) {
    setEditId(product.id);
    setDraft({
      name: product.name,
      price: String(product.price),
      quantity: String(product.quantity),
    });
    setDraftErrors({});
  }

  function handleDraftChange(event) {
    setDraft({ ...draft, [event.target.name]: event.target.value });
  }

  function saveEdit() {
    const errors = validate(draft);
    setDraftErrors(errors);
    if (Object.keys(errors).length) return;

    setProducts(
      products.map((p) => (p.id === editId ? { id: p.id, ...toProduct(draft) } : p)),
    );
    setEditId(null);
  }

  function handleDraftKeyDown(event) {
    if (event.key === "Enter") saveEdit();
    if (event.key === "Escape") setEditId(null);
  }

  // общая сумма (пересчитывается при каждом рендере)
  const total =
    Math.round(products.reduce((sum, p) => sum + p.price * p.quantity, 0) * 100) / 100;

  return (
    <section>
      <h1>Калькулятор продуктов</h1>

      <form className="card calc-form" onSubmit={handleAdd} noValidate>
        <div className="field">
          <label htmlFor="name">Название</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Например, молоко"
            value={form.name}
            onChange={handleFormChange}
            className={formErrors.name ? "invalid" : ""}
          />
          {formErrors.name && <span className="error-text">{formErrors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="price">Цена за единицу, ₽</label>
          <input
            id="price"
            name="price"
            type="text"
            inputMode="decimal"
            placeholder="89.90"
            value={form.price}
            onChange={handleFormChange}
            className={formErrors.price ? "invalid" : ""}
          />
          {formErrors.price && <span className="error-text">{formErrors.price}</span>}
        </div>

        <div className="field">
          <label htmlFor="quantity">Количество</label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            inputMode="numeric"
            placeholder="2"
            value={form.quantity}
            onChange={handleFormChange}
            className={formErrors.quantity ? "invalid" : ""}
          />
          {formErrors.quantity && (
            <span className="error-text">{formErrors.quantity}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Добавить
        </button>
      </form>

      <p className="hint">
        Чтобы изменить продукт, дважды кликните по строке или нажмите «Изменить».
        Enter — сохранить, Esc — отмена.
      </p>

      <table className="calc-table">
        <thead>
          <tr>
            <th>Название</th>
            <th>Цена</th>
            <th>Кол-во</th>
            <th>Стоимость</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan="5" className="empty">
                Покупок пока нет — добавьте первую
              </td>
            </tr>
          )}

          {products.map((product) =>
            product.id === editId ? (
              <tr key={product.id} className="editing" onKeyDown={handleDraftKeyDown}>
                <td>
                  <input
                    name="name"
                    type="text"
                    value={draft.name}
                    onChange={handleDraftChange}
                    className={draftErrors.name ? "invalid" : ""}
                    autoFocus
                  />
                  {draftErrors.name && (
                    <span className="error-text">{draftErrors.name}</span>
                  )}
                </td>
                <td>
                  <input
                    name="price"
                    type="text"
                    inputMode="decimal"
                    value={draft.price}
                    onChange={handleDraftChange}
                    className={draftErrors.price ? "invalid" : ""}
                  />
                  {draftErrors.price && (
                    <span className="error-text">{draftErrors.price}</span>
                  )}
                </td>
                <td>
                  <input
                    name="quantity"
                    type="text"
                    inputMode="numeric"
                    value={draft.quantity}
                    onChange={handleDraftChange}
                    className={draftErrors.quantity ? "invalid" : ""}
                  />
                  {draftErrors.quantity && (
                    <span className="error-text">{draftErrors.quantity}</span>
                  )}
                </td>
                <td>—</td>
                <td className="actions">
                  <button type="button" className="btn btn-primary" onClick={saveEdit}>
                    Сохранить
                  </button>
                  <button type="button" className="btn" onClick={() => setEditId(null)}>
                    Отмена
                  </button>
                </td>
              </tr>
            ) : (
              <tr
                key={product.id}
                onDoubleClick={() => startEdit(product)}
                title="Двойной клик — редактировать"
              >
                <td>{product.name}</td>
                <td>{rub(product.price)}</td>
                <td>{product.quantity}</td>
                <td>{rub(product.price * product.quantity)}</td>
                <td className="actions">
                  <button type="button" className="btn" onClick={() => startEdit(product)}>
                    Изменить
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleDelete(product.id)}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>

      <p className="total">
        Итого: <strong>{rub(total)}</strong>
      </p>
    </section>
  );
}
