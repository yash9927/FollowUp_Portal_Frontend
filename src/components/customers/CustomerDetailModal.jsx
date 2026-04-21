import React from 'react';
import Modal from '../ui/Modal';
import { 
  PhoneIcon, 
  EnvelopeIcon,
  CalendarIcon,
  DocumentTextIcon,
  PencilIcon,
  ChatBubbleLeftIcon
} from '@heroicons/react/24/outline';

const statusColors = {
  lead: 'bg-blue-100 text-blue-700',
  interested: 'bg-green-100 text-green-700',
  negotiation: 'bg-yellow-100 text-yellow-700',
  closed: 'bg-purple-100 text-purple-700',
  'not-interested': 'bg-gray-100 text-gray-700',
};

const CustomerDetailModal = ({ isOpen, onClose, customer, onEdit }) => {
  if (!customer) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Customer Details">
      <div className="space-y-6">
        {/* Header with Status */}
        <div className="flex items-center justify-between pb-4 border-b border-secondary-100">
          <div>
            <h2 className="text-portal-title text-secondary-900">{customer.name}</h2>
            <div className="flex items-center mt-2 space-x-3">
              <span className={`px-2 py-1 text-portal-tiny font-medium rounded-full ${statusColors[customer.status]}`}>
                {customer.status}
              </span>
              {customer.nextFollowup && (
                <span className="text-portal-body text-secondary-500 flex items-center gap-1">
                  <CalendarIcon className="h-3.5 w-3.5" />
                  Next: {customer.nextFollowup}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={() => {
              onClose();
              onEdit();
            }}
            className="flex items-center gap-2 px-3 py-1.5 border border-secondary-300 rounded-lg text-portal-body text-secondary-700 font-medium hover:bg-secondary-50 transition-colors"
          >
            <PencilIcon className="h-4 w-4" />
            Edit
          </button>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-sm text-secondary-800 uppercase tracking-wider mb-3">Contact Information</h3>
          <div className="space-y-3 bg-secondary-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <PhoneIcon className="h-5 w-5 text-secondary-400" />
              <span className="text-portal-body text-secondary-700">{customer.phone}</span>
            </div>
            {customer.email && (
              <div className="flex items-center space-x-3">
                <EnvelopeIcon className="h-5 w-5 text-secondary-400" />
                <span className="text-portal-body text-secondary-700">{customer.email}</span>
              </div>
            )}
            <div className="flex items-center space-x-3">
              <DocumentTextIcon className="h-5 w-5 text-secondary-400" />
              <span className="text-portal-body text-secondary-700">Service: {customer.service}</span>
            </div>
            <div className="flex items-center space-x-3">
              <CalendarIcon className="h-5 w-5 text-secondary-400" />
              <span className="text-portal-body text-secondary-700">Added: {customer.createdAt}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {customer.notes && (
          <div>
            <h3 className="text-sm text-secondary-800 uppercase tracking-wider mb-3">Notes</h3>
            <div className="bg-secondary-50 rounded-lg p-4">
              <p className="text-portal-body text-secondary-700 whitespace-pre-wrap">{customer.notes}</p>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div>
          <h3 className="text-sm text-secondary-800 uppercase tracking-wider mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-portal-body font-medium hover:bg-green-700 transition-colors">
              <PhoneIcon className="h-4 w-4" />
              Call
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-portal-body font-medium hover:bg-emerald-700 transition-colors">
              <ChatBubbleLeftIcon className="h-4 w-4" />
              WhatsApp
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-portal-body font-medium hover:bg-primary-700 transition-colors col-span-2">
              <CalendarIcon className="h-4 w-4" />
              Schedule Follow-up
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CustomerDetailModal;