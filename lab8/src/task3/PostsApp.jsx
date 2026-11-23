import { Link, NavLink, Route, Routes } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { makeId } from "../utils.js";
import PostsListPage from "./PostsListPage.jsx";
import AddPostPage from "./AddPostPage.jsx";
import PostPage from "./PostPage.jsx";

const BASE = "/task3";

// Приложение с отдельными страницами: список, добавление, просмотр поста
export default function PostsApp() {
  const [posts, setPosts] = useLocalStorage("lab8-posts-task3", []);

  function addPost(title, text) {
    const post = { id: makeId(), title, text, date: new Date().toISOString() };
    setPosts([post, ...posts]);
  }

  function deletePost(id) {
    setPosts(posts.filter((post) => post.id !== id));
  }

  return (
    <section>
      <h1>
        <Link to={BASE} className="plain-link">
          Посты
        </Link>
      </h1>

      <nav className="sub-nav">
        <NavLink to={BASE} end>
          Список постов
        </NavLink>
        <NavLink to={`${BASE}/add`}>Добавить пост</NavLink>
      </nav>

      <Routes>
        <Route
          index
          element={<PostsListPage posts={posts} onDelete={deletePost} basePath={BASE} />}
        />
        <Route path="add" element={<AddPostPage onAdd={addPost} basePath={BASE} />} />
        <Route
          path="post/:id"
          element={<PostPage posts={posts} onDelete={deletePost} basePath={BASE} />}
        />
        <Route path="*" element={<p>Страница не найдена</p>} />
      </Routes>
    </section>
  );
}
