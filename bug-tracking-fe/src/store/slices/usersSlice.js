import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: [],
  searchTerm: '',
  currentPage: 1,
  itemsPerPage: 10,
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action) => {
      // Sort users by ID in ascending order
      state.data = [...action.payload].sort((a, b) => a.id - b.id);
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
      state.currentPage = 1; // Reset to first page on search
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setItemsPerPage: (state, action) => {
      state.itemsPerPage = action.payload;
      state.currentPage = 1; // Reset to first page when changing items per page
    },
  },
});

export const {
  setUsers,
  setLoading,
  setError,
  setSearchTerm,
  setCurrentPage,
  setItemsPerPage,
} = usersSlice.actions;

// Selectors
export const selectFilteredUsers = (state) => {
  const { data, searchTerm } = state.users;
  let filtered = data;
  
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = data.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term)
    );
  }
  
  // Ensure sorted by ID in ascending order
  return [...filtered].sort((a, b) => a.id - b.id);
};

export const selectPaginatedUsers = (state) => {
  const filtered = selectFilteredUsers(state);
  const { currentPage, itemsPerPage } = state.users;
  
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

export default usersSlice.reducer;

