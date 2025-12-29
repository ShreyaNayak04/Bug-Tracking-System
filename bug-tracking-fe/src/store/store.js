import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './slices/usersSlice';
import projectsReducer from './slices/projectsSlice';
import bugsReducer from './slices/bugsSlice';

export const store = configureStore({
  reducer: {
    users: usersReducer,
    projects: projectsReducer,
    bugs: bugsReducer,
  },
});

export default store;

