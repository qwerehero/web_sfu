import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PostList from '../components/PostList';
import { selectPosts } from '../features/posts/postsSlice';

export default function PostsPage() {
  const posts = useSelector(selectPosts);
  return <>
    <div className="page-intro page-intro-row"><div><div className="section-kicker">ЗАДАНИЯ 02–03 / REDUX</div><h1>Лента <em>публикаций</em></h1><p>Все заметки в одном месте. Откройте запись, чтобы прочитать её полностью.</p></div><Link className="button button-primary" to="/posts/new">Новый пост <span aria-hidden="true">＋</span></Link></div>
    <div className="list-caption">ПОСЛЕДНИЕ ЗАПИСИ <span>{posts.length}</span></div>
    <PostList />
  </>;
}
