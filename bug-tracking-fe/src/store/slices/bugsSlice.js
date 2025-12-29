import { createSlice } from '@reduxjs/toolkit';
import { BUG_PRIORITY } from '../../constants/enums';

const initialState = {
  data: [],
  searchTerm: '',
  priorityFilter: '',
  currentPage: 1,
  itemsPerPage: 10,
  loading: false,
  error: null,
};

const bugsSlice = createSlice({
  name: 'bugs',
  initialState,
  reducers: {
    setBugs: (state, action) => {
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
    setPriorityFilter: (state, action) => {
      state.priorityFilter = action.payload;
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
  setBugs,
  setLoading,
  setError,
  setSearchTerm,
  setPriorityFilter,
  setCurrentPage,
  setItemsPerPage,
} = bugsSlice.actions;

// Selectors
export const selectFilteredBugs = (state) => {
  const { data, searchTerm, priorityFilter } = state.bugs;
  
  let filtered = data;
  
  // Apply search filter
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(
      (bug) =>
        bug.title.toLowerCase().includes(term) ||
        bug.description?.toLowerCase().includes(term)
    );
  }
  
  // Apply priority filter
  if (priorityFilter) {
    filtered = filtered.filter((bug) => bug.priority === priorityFilter);
  }
  
  return filtered;
};

export const selectPaginatedBugs = (state) => {
  const filtered = selectFilteredBugs(state);
  const { currentPage, itemsPerPage } = state.bugs;
  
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

export default bugsSlice.reducer;

