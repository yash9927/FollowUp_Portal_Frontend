import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../../hooks/useNotifications';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  TrashIcon,
  CheckBadgeIcon,
  BellIcon,
} from '@heroicons/react/24/outline';

const NotificationDropdown = ({ onClose }) => {
  const navigate = useNavigate();
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification, clearAllNotifications } = useNotifications();

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'border-l-4 border-red-500';
      case 'medium': return 'border-l-4 border-yellow-500';
      case 'low': return 'border-l-4 border-green-500';
      default: return '';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'followup': return '🔔';
      case 'overdue': return '⚠️';
      case 'customer': return '👤';
      case 'message': return '💬';
      default: return '📢';
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    if (notification.link) {
      navigate(notification.link);
      onClose();
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-secondary-200 z-50 overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-secondary-200 bg-secondary-50">
        <div>
          <h3 className="text-sm text-secondary-800">Notifications</h3>
          <p className="text-portal-tiny text-secondary-500">{unreadCount} unread</p>
        </div>
        <div className="flex gap-2">
          {notifications.length > 0 && (
            <>
              <button
                onClick={markAllAsRead}
                className="p-1.5 text-secondary-500 hover:text-primary-600 transition-colors"
                title="Mark all as read"
              >
                <CheckBadgeIcon className="h-4 w-4" />
              </button>
              <button
                onClick={clearAllNotifications}
                className="p-1.5 text-secondary-500 hover:text-red-600 transition-colors"
                title="Clear all"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Notification List */}
      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="py-8 text-center">
            <BellIcon className="h-12 w-12 text-secondary-300 mx-auto mb-2" />
            <p className="text-portal-body text-secondary-500">No notifications</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              className={`px-4 py-3 border-b border-secondary-100 cursor-pointer hover:bg-secondary-50 transition-colors ${getPriorityColor(notification.priority)} ${!notification.read ? 'bg-primary-50/30' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 text-sm">
                  {getTypeIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="text-portal-body font-semibold text-secondary-900">
                      {notification.title}
                    </p>
                    <div className="flex gap-1 ml-2">
                      {!notification.read && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            markAsRead(notification.id);
                          }}
                          className="text-secondary-400 hover:text-primary-600"
                        >
                          <CheckCircleIcon className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                        className="text-secondary-400 hover:text-red-600"
                      >
                        <XCircleIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-portal-body text-secondary-600 mt-1 line-clamp-2">
                    {notification.message}
                  </p>
                  <p className="text-portal-tiny text-secondary-400 mt-1">
                    {formatTime(notification.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {notifications.length > 0 && (
        <div className="px-4 py-2 border-t border-secondary-200 bg-secondary-50">
          <button
            onClick={() => {
              navigate('/notifications');
              onClose();
            }}
            className="w-full text-center text-portal-tiny text-primary-600 hover:text-primary-700 font-medium"
          >
            View All Notifications
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;