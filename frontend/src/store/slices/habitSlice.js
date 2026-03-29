import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';

export const fetchHabits = createAsyncThunk('habits/fetch', async (_, thunkAPI) => {
  try {
    const response = await API.get('/habits');
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch habits');
  }
});

export const createHabit = createAsyncThunk('habits/create', async (habitData, thunkAPI) => {
  try {
    const response = await API.post('/habits', habitData);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to create habit');
  }
});

const habitSlice = createSlice({
  name: 'habits',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHabits.pending, (state) => { state.isLoading = true; })
      .addCase(fetchHabits.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchHabits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createHabit.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export default habitSlice.reducer;
