import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

export const login = createAsyncThunk('user/login', async (data, thunkAPI) => {
  try {
    const res = await axios.post(`${API_URL}/auth/login`, data, { withCredentials: true });
    return res.data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Login failed');
  }
});

export const register = createAsyncThunk('user/register', async (data, thunkAPI) => {
  try {
    const res = await axios.post(`${API_URL}/auth/register`, data, { withCredentials: true });
    return res.data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Registration failed');
  }
});

const userSlice = createSlice({
  name: 'user',
  initialState: { userInfo: null, loading: false, error: null },
  reducers: {
    logout(state) { state.userInfo = null; state.error = null; },
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.loading = false; state.userInfo = action.payload; state.error = null; })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload || action.error.message; })
      .addCase(register.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(register.fulfilled, (state, action) => { state.loading = false; state.userInfo = action.payload; state.error = null; })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload || action.error.message; });
  },
});

export const { logout, clearError } = userSlice.actions;
export default userSlice.reducer;
