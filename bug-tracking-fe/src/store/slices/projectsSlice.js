import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: [],
  searchTerm: '',
  currentPage: 1,
  itemsPerPage: 10,
  loading: false,
  error: null,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setProjects: (state, action) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setItemsPerPage: (state, action) => {
      state.itemsPerPage = action.payload;
      state.currentPage = 1;
    },
  },
});

export const {
  setProjects,
  setLoading,
  setError,
  setSearchTerm,
  setCurrentPage,
  setItemsPerPage,
} = projectsSlice.actions;

// Selectors
export const selectFilteredProjects = (state) => {
  const { data, searchTerm } = state.projects;
  if (!searchTerm) return data;
  
  const term = searchTerm.toLowerCase();
  return data.filter(
    (project) =>
      project.name.toLowerCase().includes(term) ||
      project.description?.toLowerCase().includes(term)
  );
};

export const selectPaginatedProjects = (state) => {
  const filtered = selectFilteredProjects(state);
  const { currentPage, itemsPerPage } = state.projects;
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  return {
    data: filtered.slice(startIndex, endIndex),
    totalItems: filtered.length,
    totalPages: Math.ceil(filtered.length / itemsPerPage),
    currentPage,
    itemsPerPage,
  };
};

export default projectsSlice.reducer;

