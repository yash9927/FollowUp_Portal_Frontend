import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { CogIcon, BellIcon, ShieldCheckIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const SettingsPage = () => {
  const { user } = useAuth();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 md:p-8 space-y-6"
    >
      {/* Symmetrical Portal Header */}
      <div className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
        <div className="w-full bg-primary-900 px-6 py-3 flex justify-between items-center">
          <div className="text-sm font-semibold text-white tracking-wide uppercase">
            Settings
          </div>
        </div>

        <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
          <div className="text-portal-body text-secondary-500">
            Manage your account preferences, notifications, and security
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3 mb-4">
            <UserCircleIcon className="h-6 w-6 text-indigo-600" />
            <div className="text-base font-semibold text-gray-900">Profile Settings</div>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                defaultValue={user?.name || ''}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                defaultValue={user?.email || ''}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                disabled
              />
            </div>
            <button className="text-indigo-600 text-sm hover:text-indigo-800">
              Edit Profile →
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3 mb-4">
            <BellIcon className="h-6 w-6 text-indigo-600" />
            <div className="text-base font-semibold text-gray-900">Notifications</div>
          </div>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Email notifications</span>
              <input type="checkbox" className="toggle" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Browser notifications</span>
              <input type="checkbox" className="toggle" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Daily follow-up reminders</span>
              <input type="checkbox" className="toggle" defaultChecked />
            </label>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3 mb-4">
            <ShieldCheckIcon className="h-6 w-6 text-indigo-600" />
            <div className="text-base font-semibold text-gray-900">Security</div>
          </div>
          <div className="space-y-3">
            <button className="text-indigo-600 text-sm hover:text-indigo-800 block">
              Change Password →
            </button>
            <button className="text-indigo-600 text-sm hover:text-indigo-800 block">
              Enable Two-Factor Authentication →
            </button>
          </div>
        </div>

        {/* Message Templates - Link to Templates Page */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CogIcon className="h-6 w-6 text-indigo-600" />
            <div className="text-base font-semibold text-gray-900">Message Templates</div>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Manage your WhatsApp and email templates
          </p>
          <Link to="/settings/templates" className="text-indigo-600 text-sm hover:text-indigo-800">
            Manage Templates →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
          <div className="text-base font-semibold text-gray-900 mb-2">Communication</div>
          <p className="text-sm text-gray-600 mb-3">
            Review logged calls, WhatsApp, and emails across all customers.
          </p>
          <Link to="/communication/history" className="text-indigo-600 text-sm hover:text-indigo-800">
            Open Communication History →
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default SettingsPage;