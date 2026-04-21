import React from 'react';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

const MessageTemplate = ({ template, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-secondary-200 rounded-lg p-4 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="text-portal-body font-semibold text-secondary-900">{template.name}</h4>
          <span className={`inline-block px-2 py-1 text-portal-tiny font-medium rounded-full mt-2 ${
            template.type === 'whatsapp' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {template.type === 'whatsapp' ? 'WhatsApp' : 'Email'}
          </span>
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => onEdit(template)}
            className="p-1.5 text-secondary-400 hover:text-primary-600 transition-colors"
            title="Edit"
          >
            <PencilIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(template._id || template.id)}
            className="p-1.5 text-secondary-400 hover:text-red-600 transition-colors"
            title="Delete"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
      <p className="text-portal-body text-secondary-600 mt-2 line-clamp-3">{template.message}</p>
    </div>
  );
};

export default MessageTemplate;