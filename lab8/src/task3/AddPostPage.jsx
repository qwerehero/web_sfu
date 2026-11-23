import { useNavigate } from "react-router-dom";
import PostForm from "../task2/PostForm.jsx";

// Страница 2: добавление поста. После публикации возвращаемся к списку.
export default function AddPostPage({ onAdd, basePath }) {
  const navigate = useNavigate();

  function handleAdd(title, text) {
    onAdd(title, text);
    navigate(basePath);
  }

  return <PostForm onAdd={handleAdd} />;
}
