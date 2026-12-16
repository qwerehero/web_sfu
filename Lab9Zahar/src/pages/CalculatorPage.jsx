import React from 'react';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';

export default function CalculatorPage() {
  return <>
    <div className="page-intro"><div className="section-kicker">ЗАДАНИЕ 01 / REDUX</div><h1>Калькулятор <em>покупок</em></h1><p>Добавляйте товары в список и следите за общей стоимостью корзины.</p></div>
    <ProductForm />
    <ProductTable />
  </>;
}
