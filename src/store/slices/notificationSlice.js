import { createSlice } from '@reduxjs/toolkit';

// Dummy notifications
const dummyNotifications = [
  {
    id: 1,
    title: 'Follow-up Reminder',
    message: 'Call Rahul Sharma in 30 minutes',
    type: 'followup',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    link: '/followups',
    priority: 'high',
  },
  {
    id: 2,
    title: 'New Customer Added',
    message: 'Amit Patel has been added as a new customer',
    type: 'customer',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    link: '/customers/2',
    priority: 'medium',
  },
  {
    id: 3,
    title: 'Follow-up Completed',
    message: 'You completed a follow-up with Priya Singh',
    type: 'followup',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    link: '/followups',
    priority: 'low',
  },
  {
    id: 4,
    title: 'Overdue Follow-up',
    message: 'Follow-up with Rajesh Kumar is overdue by 2 days',
    type: 'overdue',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    link: '/followups?tab=overdue',
    priority: 'high',
  },
  {
    id: 5,
    title: 'New WhatsApp Message',
    message: 'Neha Gupta replied to your WhatsApp message',
    type: 'message',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
    link: '/communication/history',
    priority: 'medium',
  },
];

const initialState = {
  notifications: dummyNotifications,
  unreadCount: dummyNotifications.filter(n => !n.read).length,
  settings: {
    emailNotifications: true,
    browserNotifications: true,
    followupReminders: true,
    overdueReminders: true,
    newCustomerAlerts: true,
    messageAlerts: true,
  },
  isLoading: false,
  error: null,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      const newNotification = {
        id: Date.now(),
        read: false,
        createdAt: new Date().toISOString(),
        ...action.payload,
      };
      state.notifications.unshift(newNotification);
      state.unreadCount += 1;
    },
    markAsRead: (state, action) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount -= 1;
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach(n => {
        if (!n.read) n.read = true;
      });
      state.unreadCount = 0;
    },
    deleteNotification: (state, action) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        state.unreadCount -= 1;
      }
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
    clearAllNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
    updateSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  addNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
  updateSettings,
  setLoading,
} = notificationSlice.actions;

export default notificationSlice.reducer;