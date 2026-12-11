import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from '@reduxjs/toolkit';

export const appAdapter = createEntityAdapter();
const initialState = appAdapter.getInitialState({
  loading: false,
  theme: 'light',
  menuOpen: false,
  menuView: 'login',
  deleteOpen: false,
  deleteData: null,
  memoryOpen: false,
  appSuccess: null,
  appErrors: null,
});

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setMenuOpen: (state, action) => {
      state.menuOpen = action.payload;
      if (action.payload === false) {
        state.menuView = 'login';
      }
    },
    setMenuView: (state, action) => {
      state.menuView = action.payload;
    },
    openDelete: (state, action) => {
      state.deleteOpen = action.payload;
    },
    setDeleteData: (state, action) => {
      state.deleteData = action.payload;
    },
    setMemoryOpen: (state, action) => {
      state.memoryOpen = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase('user/logout', () => initialState);
  },
});

export const {
  setTheme,
  setMenuOpen,
  setMenuView,
  openDelete,
  setDeleteData,
  setMemoryOpen,
} = appSlice.actions;

export default appSlice.reducer;
