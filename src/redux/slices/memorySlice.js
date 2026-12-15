import {
  createEntityAdapter,
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';
import doSomethingApi from '../../api/doSomethingApi';

export const createMemory = createAsyncThunk(
  'memory/create_new_memory',
  async (data, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.post('/api/memories', data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const getMemories = createAsyncThunk(
  'memory/get_memories',
  async (_, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.get('/api/memories');
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const forgetMemory = createAsyncThunk(
  'memory/forget_memory',
  async (data, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.delete(`/api/memories/${data}/delete`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const memoryAdapter = createEntityAdapter();
const initialState = memoryAdapter.getInitialState({
  loading: false,
  date: '',
  location: '',
  eventId: '',
  memory: null,
  allMemories: [],
  memorySuccess: null,
  memoryErrors: null,
});

export const memorySlice = createSlice({
  name: 'memory',
  initialState,
  reducers: {
    setMemoryDate: (state, action) => {
      state.date = action.payload;
    },
    setMemoryLocation: (state, action) => {
      state.location = action.payload;
    },
    setEventId: (state, action) => {
      state.eventId = action.payload;
    },
    clearMemorySuccess: (state) => {
      state.memorySuccess = null;
    },
    clearMemoryErrors: (state) => {
      state.memoryErrors = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createMemory.pending, (state) => {
        state.loading = true;
        state.memoryErrors = null;
      })
      .addCase(createMemory.fulfilled, (state, action) => {
        state.loading = false;
        state.memory = action.payload.newMemory;
        state.allMemories = action.payload.memories;
        state.memorySuccess = action.payload.success;
        state.date = '';
        state.location = '';
        state.eventId = '';
        state.memoryErrors = null;
      })
      .addCase(createMemory.rejected, (state, action) => {
        state.loading = false;
        state.memoryErrors = action.payload;
      })
      .addCase(getMemories.pending, (state) => {
        state.loading = true;
        state.memoryErrors = null;
      })
      .addCase(getMemories.fulfilled, (state, action) => {
        state.loading = false;
        state.allMemories = action.payload;
        state.memoryErrors = null;
      })
      .addCase(getMemories.rejected, (state, action) => {
        state.loading = false;
        state.memoryErrors = action.payload;
      })
      .addCase(forgetMemory.pending, (state) => {
        state.loading = true;
        state.memoryErrors = null;
      })
      .addCase(forgetMemory.fulfilled, (state, action) => {
        state.loading = false;
        state.allMemories = action.payload.allMemories;
        state.memorySuccess = action.payload.success;
        state.memoryErrors = null;
      })
      .addCase(forgetMemory.rejected, (state, action) => {
        state.loading = false;
        state.memoryErrors = action.payload;
      })
      .addCase('user/logout', () => initialState);
  },
});

export const {
  setMemoryDate,
  setMemoryLocation,
  setEventId,
  clearMemorySuccess,
  clearMemoryErrors,
} = memorySlice.actions;

export default memorySlice.reducer;
