import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import customerReducer from './slices/customerSlice';
import followupReducer from './slices/followupSlice';
import communicationReducer from './slices/communicationSlice';
import notificationReducer from './slices/notificationSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  customers: customerReducer,
  followups: followupReducer,
  communication: communicationReducer,
  notifications: notificationReducer,
});

export default rootReducer;