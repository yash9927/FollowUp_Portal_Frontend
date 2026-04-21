import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { communicationApi } from '../../services/api';

export const fetchCommunications = createAsyncThunk(
  'communication/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await communicationApi.getCommunications();
      return Array.isArray(data.listData) ? data.listData : [];
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch');
    }
  }
);

export const fetchTemplates = createAsyncThunk(
  'communication/fetchTemplates',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await communicationApi.getTemplates();
      return Array.isArray(data.listData) ? data.listData : [];
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch');
    }
  }
);

export const sendNewMessage = createAsyncThunk(
  'communication/send',
  async (messageData, { rejectWithValue }) => {
    try {
      const { data } = await communicationApi.sendCommunication(messageData);
      const row = data?.listData?.[0];
      if (!row) return rejectWithValue('Invalid server response');
      return row;
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        'Failed to log communication';
      return rejectWithValue(typeof msg === 'string' ? msg : 'Failed to send');
    }
  }
);

const communicationSlice = createSlice({
  name: 'communication',
  initialState: {
    history: [],
    templates: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommunications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCommunications.fulfilled, (state, action) => {
        state.loading = false;
        state.history = action.payload;
      })
      .addCase(fetchCommunications.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchTemplates.fulfilled, (state, action) => {
        state.templates = action.payload;
      })
      .addCase(sendNewMessage.fulfilled, (state, action) => {
        if (action.payload) state.history.unshift(action.payload);
      });
  },
});

export default communicationSlice.reducer;
