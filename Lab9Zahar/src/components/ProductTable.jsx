import React from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { productDeleted, productUpdated, selectProducts, selectProductsTotal } from '../features/products/productsSlice';

const money = (value) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' }).format(value);

export default function ProductTable() {
  const products = useSelector(selectProducts);
  const total = useSelector(selectProductsTotal);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ name: '', price: '', quantity: '' });
  const [error, setError] = useState('');

  const startEdit = (product) => {
    setEditingId(product.id);
    setDraft({ name: product.name, price: String(product.price), quantity: String(product.quantity) });
    setError('');
  };
  const saveEdit = (event) => {
    event.preventDefault();
    const name = draft.name.trim();
    const price = Number(draft.price);
    const quantity = Number(draft.quantity);
    if (!name || !Number.isFinite(price) || price <= 0 || !Number.isInteger(quantity) || quantity < 1) {
      setError('Проверьте название, цену и количество. Цена должна быть больше 0, количество — целым числом от 1.');
      return;
    }
    dispatch(productUpdated({ id: editingId, name, price, quantity }));
    setEditingId(null);
    setError('');
  };

  return (
    <section className="table-card">
      <div className="table-heading">
        <div><div className="section-kicker">ВАШИ ПОКУПКИ</div><h2>Состав списка</h2></div>
        <span className="item-count">{products.length} поз.</span>
      </div>
      {products.length === 0 ? (
        <div className="empty-state"><span className="empty-symbol">—</span><strong>Пока нет покупок</strong><p>Добавьте первый продукт с помощью формы выше.</p></div>
      ) : (
        <div className="table-scroll">
          <table className="products-table">
            <thead><tr><th>Наименование</th><th>Цена за ед.</th><th>Кол-во</th><th>Стоимость</th><th><span className="sr-only">Действия</span></th></tr></thead>
            <tbody>
              {products.map((product, index) => editingId === product.id ? (
                <tr key={product.id} className="editing-row">
                  <td><input aria-label="Название" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></td>
                  <td><input aria-label="Цена" type="number" min="0.01" step="0.01" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} /></td>
                  <td><input aria-label="Количество" type="number" min="1" step="1" value={draft.quantity} onChange={(e) => setDraft({ ...draft, quantity: e.target.value })} /></td>
                  <td className="numeric">—</td>
                  <td><div className="action-group"><button className="text-action" onClick={saveEdit}>Сохранить</button><button className="text-action muted-action" onClick={() => { setEditingId(null); setError(''); }}>Отмена</button></div></td>
                </tr>
              ) : (
                <tr key={product.id} onDoubleClick={() => startEdit(product)} title="Дважды щёлкните, чтобы изменить" className="product-row">
                  <td><span className="row-index">{String(index + 1).padStart(2, '0')}</span>{product.name}</td>
                  <td>{money(product.price)}</td>
                  <td>{product.quantity}</td>
                  <td className="numeric">{money(product.price * product.quantity)}</td>
                  <td><div className="action-group"><button className="text-action" onClick={() => startEdit(product)} aria-label={`Редактировать ${product.name}`}>Изменить</button><button className="text-action delete-action" onClick={() => dispatch(productDeleted(product.id))} aria-label={`Удалить ${product.name}`}>Удалить</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {error && <p className="form-error table-error" role="alert">{error}</p>}
      <div className="total-line"><span>Итого к оплате</span><strong>{money(total)}</strong></div>
      <p className="table-hint">Для редактирования можно дважды щёлкнуть по строке.</p>
    </section>
  );
}
