import { createSlice, nanoid } from '@reduxjs/toolkit';

const postsSlice = createSlice({
  name: 'posts',
  initialState: [],
  reducers: {
    postAdded: {
      reducer(state, action) { state.unshift(action.payload); },
      prepare({ title, text }) {
        return { payload: { id: nanoid(), title: title.trim(), text: text.trim(), publishedAt: new Date().toISOString() } };
      },
    },
    postDeleted(state, action) {
      return state.filter((post) => post.id !== action.payload);
    },
  },
});

export const { postAdded, postDeleted } = postsSlice.actions;
export const selectPosts = (state) => state.posts;
export const selectPostById = (state, postId) => state.posts.find((post) => post.id === postId);
export default postsSlice.reducer;
