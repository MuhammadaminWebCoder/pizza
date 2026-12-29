import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SortOption = 'mashhurlik' | 'narx' | 'nom';

interface UiState {
  sortBy: SortOption;
  selectedCategoryId: string | number | null;
  isCartOpen: boolean;
  isLoading: boolean;
  theme: 'light' | 'dark';
}

const initialState: UiState = {
  sortBy: 'mashhurlik',
  selectedCategoryId: null,
  isCartOpen: false,
  isLoading: false,
  theme: 'light',
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string | number | null>) => {
      state.selectedCategoryId = action.payload;
    },

    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },

    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },

    openCart: (state) => {
      state.isCartOpen = true;
    },

    closeCart: (state) => {
      state.isCartOpen = false;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },

    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
  },
});

export const {
  setSelectedCategory,
  setSortBy,
  toggleCart,
  openCart,
  closeCart,
  setLoading,
  toggleTheme,
  setTheme,
} = uiSlice.actions;

export default uiSlice.reducer;
