import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async () => {
  const res = await axios.get(`${API_URL}/wishlist`, { withCredentials: true });
  return res.data;
});

export const addToWishlist = createAsyncThunk('wishlist/add', async (productId) => {
  const res = await axios.post(`${API_URL}/wishlist/add`, { productId }, { withCredentials: true });
  return res.data;
});

export const removeFromWishlist = createAsyncThunk('wishlist/remove', async (productId) => {
  await axios.delete(`${API_URL}/wishlist/remove/${productId}`, { withCredentials: true });
  return productId;
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    toggleWishlistLocal: (state, action) => {
      const exists = state.items.find(item => item._id === action.payload._id);
      if (exists) {
        state.items = state.items.filter(item => item._id !== action.payload._id);
      } else {
        state.items.push(action.payload);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => { state.loading = true; })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload?.products || [];
      })
      .addCase(fetchWishlist.rejected, (state, action) => { 
        state.loading = false; 
        state.error = action.error.message; 
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        if (!state.items.find(item => item._id === action.payload._id)) {
          state.items.push(action.payload);
        }
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload);
      });
  },
});

export const { toggleWishlistLocal } = wishlistSlice.actions;
export default wishlistSlice.reducer;
