import PostList from "../task2/PostList.jsx";

// Страница 1: список постов
export default function PostsListPage({ posts, onDelete, basePath }) {
  return (
    <div>
      <h2>Все посты</h2>
      <PostList posts={posts} onDelete={onDelete} withLinks basePath={basePath} />
    </div>
  );
}
