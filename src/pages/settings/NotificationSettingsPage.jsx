import React from 'react';
import { motion } from 'framer-motion';
import { useNotifications } from '../../hooks/useNotifications';
import { BellIcon, EnvelopeIcon, DevicePhoneMobileIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const NotificationSettingsPage = () => {
  const { settings, updateSettings, requestBrowserPermission } = useNotifications();

  const handleToggle = (key) => {
    updateSettings({ [key]: !settings[key] });
  };

  const handleBrowserPermission = async () => {
    const granted = await requestBrowserPermission();
    if (granted) {
      updateSettings({ browserNotifications: true });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 md:p-8 space-y-6"
    >
      <div>
        <h1 className="text-portal-title text-secondary-900">Notification Settings</h1>
        <p className="text-portal-body text-secondary-500 mt-1">
          Configure how and when you receive notifications
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notification Channels */}
        <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
          <div className="bg-primary-900 px-6 py-3">
            <h2 className="text-sm text-white uppercase tracking-wider">Notification Channels</h2>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <BellIcon className="h-5 w-5 text-secondary-500" />
                <div>
                  <p className="text-portal-body font-medium text-secondary-900">In-App Notifications</p>
                  <p className="text-portal-tiny text-secondary-500">Show notifications inside the app</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('inAppNotifications')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.inAppNotifications !== false ? 'bg-primary-600' : 'bg-secondary-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.inAppNotifications !== false ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-secondary-100">
              <div className="flex items-center gap-3">
                <EnvelopeIcon className="h-5 w-5 text-secondary-500" />
                <div>
                  <p className="text-portal-body font-medium text-secondary-900">Email Notifications</p>
                  <p className="text-portal-tiny text-secondary-500">Receive notifications via email</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('emailNotifications')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.emailNotifications ? 'bg-primary-600' : 'bg-secondary-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.emailNotifications ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-secondary-100">
              <div className="flex items-center gap-3">
                <DevicePhoneMobileIcon className="h-5 w-5 text-secondary-500" />
                <div>
                  <p className="text-portal-body font-medium text-secondary-900">Browser Notifications</p>
                  <p className="text-portal-tiny text-secondary-500">Receive push notifications in your browser</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {Notification.permission !== 'granted' && (
                  <button
                    onClick={handleBrowserPermission}
                    className="text-portal-tiny text-primary-600 hover:text-primary-700"
                  >
                    Enable
                  </button>
                )}
                <button
                  onClick={() => handleToggle('browserNotifications')}
                  disabled={Notification.permission !== 'granted'}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.browserNotifications && Notification.permission === 'granted' ? 'bg-primary-600' : 'bg-secondary-300'} ${Notification.permission !== 'granted' ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.browserNotifications && Notification.permission === 'granted' ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Types */}
        <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
          <div className="bg-primary-900 px-6 py-3">
            <h2 className="text-sm text-white uppercase tracking-wider">Notification Types</h2>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <UserGroupIcon className="h-5 w-5 text-secondary-500" />
                <div>
                  <p className="text-portal-body font-medium text-secondary-900">Follow-up Reminders</p>
                  <p className="text-portal-tiny text-secondary-500">Get reminders before scheduled follow-ups</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('followupReminders')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.followupReminders ? 'bg-primary-600' : 'bg-secondary-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.followupReminders ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-secondary-100">
              <div className="flex items-center gap-3">
                <BellIcon className="h-5 w-5 text-secondary-500" />
                <div>
                  <p className="text-portal-body font-medium text-secondary-900">Overdue Reminders</p>
                  <p className="text-portal-tiny text-secondary-500">Get alerts for overdue follow-ups</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('overdueReminders')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.overdueReminders ? 'bg-primary-600' : 'bg-secondary-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.overdueReminders ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-secondary-100">
              <div className="flex items-center gap-3">
                <UserGroupIcon className="h-5 w-5 text-secondary-500" />
                <div>
                  <p className="text-portal-body font-medium text-secondary-900">New Customer Alerts</p>
                  <p className="text-portal-tiny text-secondary-500">Get notified when new customers are added</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('newCustomerAlerts')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.newCustomerAlerts ? 'bg-primary-600' : 'bg-secondary-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.newCustomerAlerts ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-secondary-100">
              <div className="flex items-center gap-3">
                <BellIcon className="h-5 w-5 text-secondary-500" />
                <div>
                  <p className="text-portal-body font-medium text-secondary-900">Message Alerts</p>
                  <p className="text-portal-tiny text-secondary-500">Get notified for new messages</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('messageAlerts')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.messageAlerts ? 'bg-primary-600' : 'bg-secondary-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.messageAlerts ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NotificationSettingsPage;