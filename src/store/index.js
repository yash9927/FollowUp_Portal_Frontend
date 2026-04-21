import { configureStore } from '@reduxjs/toolkit';
import customerReducer from './slices/customerSlice';
import followupReducer from './slices/followupSlice';
import communicationReducer from './slices/communicationSlice'; // Import the new reducer

const store = configureStore({
  reducer: {
    customers: customerReducer,
    followups: followupReducer,
    communication: communicationReducer, // Add this line
  },
});

export default store;