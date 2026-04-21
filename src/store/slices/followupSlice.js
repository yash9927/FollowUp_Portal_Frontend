import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  fetchAllFollowups, 
  createNewFollowup, 
  updateFollowupById, 
  removeFollowupById,
  completeFollowupById,
} from '../../api/followupApi';

// 1. Async Thunks
export const fetchFollowups = createAsyncThunk('followups/fetchAll', async () => {
  return await fetchAllFollowups();
});

export const addFollowup = createAsyncThunk('followups/add', async (followupData) => {
  return await createNewFollowup(followupData);
});

export const updateFollowup = createAsyncThunk('followups/update', async (followupData) => {
  const idToUpdate = followupData._id || followupData.id;
  return await updateFollowupById(idToUpdate, followupData);
});

export const deleteFollowup = createAsyncThunk('followups/delete', async (id) => {
  await removeFollowupById(id);
  return id;
});

// Dedicated PATCH /followups/:id/complete
export const completeFollowupTask = createAsyncThunk('followups/complete', async (followup) => {
  const idToUpdate = followup._id || followup.id;
  return await completeFollowupById(idToUpdate);
});

// 2. Initial State (Starts empty!)
const initialState = {
  followups: [],
  isLoading: false,
  error: null,
};

// 3. The Slice
const followupSlice = createSlice({
  name: 'followups',
  initialState,
  reducers: {}, // No synchronous reducers needed right now
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchFollowups.pending, (state) => { state.isLoading = true; })
      .addCase(fetchFollowups.fulfilled, (state, action) => {
        state.isLoading = false;
        state.followups = action.payload;
      })
      .addCase(fetchFollowups.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      // Add
      .addCase(addFollowup.fulfilled, (state, action) => {
        state.followups.push(action.payload);
      })
      // Update & Complete (Both do the same thing: replace the old data with the new)
      .addCase(updateFollowup.fulfilled, (state, action) => {
        const index = state.followups.findIndex(f => f._id === action.payload._id);
        if (index !== -1) state.followups[index] = action.payload;
      })
      .addCase(completeFollowupTask.fulfilled, (state, action) => {
        const index = state.followups.findIndex(f => f._id === action.payload._id);
        if (index !== -1) state.followups[index] = action.payload;
      })
      // Delete
      .addCase(deleteFollowup.fulfilled, (state, action) => {
        state.followups = state.followups.filter(f => f._id !== action.payload && f.id !== action.payload);
      });
  },
});

export default followupSlice.reducer;