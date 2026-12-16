import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { postAdded } from '../features/posts/postsSlice';

export default function PostForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError('Заполните название и текст публикации.');
      return;
    }
    dispatch(postAdded({ title, text }));
    navigate('/posts');
  };

  return (
    <form className="post-form form-card" onSubmit={submit} noValidate>
      <div className="section-kicker">НОВАЯ ПУБЛИКАЦИЯ</div>
      <h2>О чём хотите рассказать?</h2>
      <label className="field">Название
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Короткий заголовок" maxLength="120" />
      </label>
      <label className="field">Текст публикации
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Напишите свою заметку..." rows="8" />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions"><button className="button button-primary" type="submit">Опубликовать <span aria-hidden="true">↗</span></button><button className="button button-quiet" type="button" onClick={() => navigate('/posts')}>Отмена</button></div>
    </form>
  );
}
