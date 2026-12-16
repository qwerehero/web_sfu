import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { postDeleted, selectPostById } from '../features/posts/postsSlice';
import { useNavigate } from 'react-router-dom';

export default function PostDetailPage() {
  const { postId } = useParams();
  const post = useSelector((state) => selectPostById(state, postId));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!post) return <section className="not-found"><div className="section-kicker">404 / НЕ НАЙДЕНО</div><h1>Такой записи нет</h1><p>Возможно, публикация была удалена.</p><Link className="button button-primary" to="/posts">Вернуться к постам</Link></section>;

  return <article className="post-detail">
    <Link className="back-link" to="/posts">← Все публикации</Link>
    <div className="section-kicker">ПУБЛИКАЦИЯ</div>
    <h1>{post.title}</h1>
    <time dateTime={post.publishedAt}>{new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(post.publishedAt))}</time>
    <div className="post-detail-text">{post.text}</div>
    <div className="detail-actions"><button className="button button-danger" onClick={() => { dispatch(postDeleted(post.id)); navigate('/posts'); }}>Удалить публикацию</button><Link className="button button-quiet" to="/posts">К списку</Link></div>
  </article>;
}
