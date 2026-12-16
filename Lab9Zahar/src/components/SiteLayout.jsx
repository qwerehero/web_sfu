import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="brand" end>
            <span className="brand-mark">Л8</span>
            <span>Практика <span className="brand-light">Redux</span></span>
          </NavLink>
          <nav className="main-nav" aria-label="Основная навигация">
            <NavLink to="/" end>Калькулятор</NavLink>
            <NavLink to="/posts">Посты</NavLink>
            <NavLink to="/posts/new">Новая запись</NavLink>
          </nav>
        </div>
      </header>
      <main className="page-wrap"><Outlet /></main>
      <footer className="site-footer">Лабораторная работа №8 · Управление состоянием с Redux Toolkit</footer>
    </div>
  );
}
