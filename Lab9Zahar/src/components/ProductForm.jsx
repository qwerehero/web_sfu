import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { productAdded } from '../features/products/productsSlice';

const initial = { name: '', price: '', quantity: '1' };

export default function ProductForm() {
  const dispatch = useDispatch();
  const [values, setValues] = useState(initial);
  const [error, setError] = useState('');

  const change = (event) => setValues({ ...values, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    const name = values.name.trim();
    const price = Number(values.price);
    const quantity = Number(values.quantity);
    if (!name) return setError('Введите название продукта.');
    if (!Number.isFinite(price) || price <= 0) return setError('Цена должна быть числом больше нуля.');
    if (!Number.isInteger(quantity) || quantity < 1) return setError('Количество должно быть целым числом не меньше 1.');
    dispatch(productAdded({ name, price, quantity }));
    setValues(initial);
    setError('');
  };

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <div className="section-kicker">СПИСОК ПОКУПОК</div>
      <h2>Добавить продукт</h2>
      <div className="form-grid">
        <label className="field field-wide">Название продукта
          <input name="name" value={values.name} onChange={change} placeholder="Например, Молоко" maxLength="80" />
        </label>
        <label className="field">Цена за единицу, ₽
          <input name="price" type="number" min="0.01" step="0.01" value={values.price} onChange={change} placeholder="0.00" />
        </label>
        <label className="field">Количество
          <input name="quantity" type="number" min="1" step="1" value={values.quantity} onChange={change} />
        </label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary" type="submit">Добавить в таблицу <span aria-hidden="true">＋</span></button>
    </form>
  );
}
