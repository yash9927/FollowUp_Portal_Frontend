import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
  addNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
  updateSettings,
} from '../store/slices/notificationSlice';

export const useNotifications = () => {
  const dispatch = useDispatch();
  const { notifications, unreadCount, settings, isLoading } = useSelector(
    (state) => state.notifications
  );

  const addNewNotification = (notification) => {
    dispatch(addNotification(notification));
    
    // Show toast notification
    toast.success(notification.title, {
      duration: 4000,
      position: 'top-right',
      icon: notification.priority === 'high' ? '🔔' : '📢',
    });
  };

  const markNotificationAsRead = (id) => {
    dispatch(markAsRead(id));
  };

  const markAllNotificationsAsRead = () => {
    dispatch(markAllAsRead());
    toast.success('All notifications marked as read');
  };

  const removeNotification = (id) => {
    dispatch(deleteNotification(id));
    toast.success('Notification removed');
  };

  const removeAllNotifications = () => {
    dispatch(clearAllNotifications());
    toast.success('All notifications cleared');
  };

  const updateNotificationSettings = (newSettings) => {
    dispatch(updateSettings(newSettings));
    toast.success('Notification settings updated');
  };

  // Request browser notification permission
  const requestBrowserPermission = async () => {
    if (!('Notification' in window)) {
      console.log('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    const permission = await Notification.requestPermission();
    return permission === 'granted';
  };

  // Send browser notification
  const sendBrowserNotification = (title, body, icon = '/favicon.ico') => {
    if (settings.browserNotifications && Notification.permission === 'granted') {
      new Notification(title, { body, icon });
    }
  };

  // Schedule follow-up reminder (to be called when follow-up is scheduled)
  const scheduleFollowUpReminder = (followup) => {
    const reminderTime = new Date(`${followup.date}T${followup.time}`);
    const now = new Date();
    const timeUntilReminder = reminderTime - now;

    if (timeUntilReminder > 0) {
      setTimeout(() => {
        addNewNotification({
          title: 'Follow-up Reminder',
          message: `You have a follow-up with ${followup.customerName} in 30 minutes`,
          type: 'followup',
          link: '/followups',
          priority: 'high',
        });

        sendBrowserNotification(
          'Follow-up Reminder',
          `You have a follow-up with ${followup.customerName} at ${followup.time}`,
          '/favicon.ico'
        );
      }, timeUntilReminder - 30 * 60 * 1000); // Remind 30 mins before
    }
  };

  return {
    notifications,
    unreadCount,
    settings,
    isLoading,
    addNotification: addNewNotification,
    markAsRead: markNotificationAsRead,
    markAllAsRead: markAllNotificationsAsRead,
    deleteNotification: removeNotification,
    clearAllNotifications: removeAllNotifications,
    updateSettings: updateNotificationSettings,
    requestBrowserPermission,
    sendBrowserNotification,
    scheduleFollowUpReminder,
  };
};