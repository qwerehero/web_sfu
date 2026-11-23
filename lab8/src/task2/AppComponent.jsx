import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { makeId } from "../utils.js";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";

// Главный компонент: объединяет форму и список постов
export default function AppComponent() {
  const [posts, setPosts] = useLocalStorage("lab8-posts-task2", []);

  function addPost(title, text) {
    const post = { id: makeId(), title, text, date: new Date().toISOString() };
    setPosts([post, ...posts]); // новые посты сверху
  }

  function deletePost(id) {
    setPosts(posts.filter((post) => post.id !== id));
  }

  return (
    <section>
      <h1>Посты</h1>
      <PostForm onAdd={addPost} />
      <PostList posts={posts} onDelete={deletePost} />
    </section>
  );
}
