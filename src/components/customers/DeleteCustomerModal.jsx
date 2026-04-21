import React from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import Modal from '../ui/Modal';

const DeleteCustomerModal = ({ isOpen, onClose, onConfirm, customerName }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Customer">
      <div className="flex flex-col items-center py-4">
        <div className="bg-red-100 rounded-full p-4 mb-4">
          <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
        </div>
        
        <h3 className="text-portal-title text-secondary-900 mb-2 text-center">
          Are you sure?
        </h3>
        
        <p className="text-portal-body text-secondary-500 text-center mb-6">
          Are you sure you want to delete <span className="font-semibold text-secondary-700">{customerName}</span>? 
          This action cannot be undone.
        </p>
        
        <div className="flex justify-center space-x-3 w-full">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-700 font-medium hover:bg-secondary-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-portal-body font-medium hover:bg-red-700 transition-colors shadow-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteCustomerModal;