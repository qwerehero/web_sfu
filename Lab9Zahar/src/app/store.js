import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import postsReducer from '../features/posts/postsSlice';

const loadState = () => {
  try {
    const saved = localStorage.getItem('lab8-redux-state');
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    posts: postsReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  try {
    localStorage.setItem('lab8-redux-state', JSON.stringify(store.getState()));
  } catch {
    // Приложение продолжает работать, даже если хранилище браузера недоступно.
  }
});
