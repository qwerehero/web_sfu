import { Link } from "react-router-dom";
import { formatDate } from "../utils.js";

// Независимый компонент: список постов.
// withLinks — в задании 3 заголовок поста становится ссылкой на страницу поста.
export default function PostList({ posts, onDelete, withLinks = false, basePath = "" }) {
  if (posts.length === 0) {
    return <p className="empty">Постов пока нет</p>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <article className="card post" key={post.id}>
          <h3>
            {withLinks ? (
              <Link to={`${basePath}/post/${post.id}`}>{post.title}</Link>
            ) : (
              post.title
            )}
          </h3>
          <p className="post-text">{post.text}</p>
          <div className="post-footer">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onDelete(post.id)}
            >
              Удалить
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
