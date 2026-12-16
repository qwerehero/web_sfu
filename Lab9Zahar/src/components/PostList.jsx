import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { postDeleted, selectPosts } from '../features/posts/postsSlice';

const formatDate = (date) => new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(date));

export default function PostList() {
  const posts = useSelector(selectPosts);
  const dispatch = useDispatch();

  if (!posts.length) {
    return <div className="empty-state posts-empty"><span className="empty-symbol">✳</span><strong>Публикаций пока нет</strong><p>Создайте первую запись — она появится на этой странице.</p><Link className="button button-primary" to="/posts/new">Создать пост</Link></div>;
  }

  return (
    <div className="posts-list">
      {posts.map((post, index) => (
        <article className="post-card" key={post.id}>
          <div className="post-meta"><span>ЗАПИСЬ {String(posts.length - index).padStart(2, '0')}</span><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></div>
          <h2><Link to={`/posts/${post.id}`}>{post.title}</Link></h2>
          <p>{post.text.length > 190 ? `${post.text.slice(0, 190)}…` : post.text}</p>
          <div className="post-card-bottom"><Link className="read-link" to={`/posts/${post.id}`}>Читать запись <span aria-hidden="true">→</span></Link><button className="text-action delete-action" onClick={() => dispatch(postDeleted(post.id))}>Удалить</button></div>
        </article>
      ))}
    </div>
  );
}
