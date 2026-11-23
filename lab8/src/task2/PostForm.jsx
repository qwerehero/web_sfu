import { useState } from "react";

// Независимый компонент: форма добавления поста
export default function PostForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    if (title.trim() === "") newErrors.title = "Введите название";
    else if (title.trim().length > 100) newErrors.title = "Не больше 100 символов";
    if (text.trim() === "") newErrors.text = "Введите текст поста";
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    onAdd(title.trim(), text.trim());
    setTitle("");
    setText("");
  }

  return (
    <form className="card post-form" onSubmit={handleSubmit} noValidate>
      <h2>Новый пост</h2>

      <div className="field">
        <label htmlFor="post-title">Название</label>
        <input
          id="post-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={errors.title ? "invalid" : ""}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div className="field">
        <label htmlFor="post-text">Текст</label>
        <textarea
          id="post-text"
          rows="5"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={errors.text ? "invalid" : ""}
        />
        {errors.text && <span className="error-text">{errors.text}</span>}
      </div>

      <button type="submit" className="btn btn-primary">
        Опубликовать
      </button>
    </form>
  );
}
