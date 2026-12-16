import React from 'react';
import PostForm from '../components/PostForm';

export default function NewPostPage() {
  return <>
    <div className="page-intro"><div className="section-kicker">ЗАДАНИЯ 02–03 / REDUX</div><h1>Создать <em>публикацию</em></h1><p>Заполните два поля — дата публикации добавится автоматически.</p></div>
    <PostForm />
  </>;
}
