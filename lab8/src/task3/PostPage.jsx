import { Link, useNavigate, useParams } from "react-router-dom";
import { formatDate } from "../utils.js";

// Страница 3: просмотр отдельного поста
export default function PostPage({ posts, onDelete, basePath }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div>
        <p>Пост не найден — возможно, он был удалён.</p>
        <Link to={basePath}>← К списку постов</Link>
      </div>
    );
  }

  function handleDelete() {
    onDelete(post.id);
    navigate(basePath);
  }

  return (
    <article className="card">
      <h2>{post.title}</h2>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <p className="post-text">{post.text}</p>
      <div className="post-footer">
        <Link to={basePath}>← К списку постов</Link>
        <button type="button" className="btn btn-danger" onClick={handleDelete}>
          Удалить
        </button>
      </div>
    </article>
  );
}
