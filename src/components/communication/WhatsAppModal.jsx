import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useCommunication } from '../../hooks/useCommunication';

const WhatsAppModal = ({ isOpen, onClose, onSend, customer }) => {
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const { whatsappTemplates } = useCommunication();

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template._id || template.id);
    let templatedMessage = template.message;
    templatedMessage = templatedMessage.replace(/{customerName}/g, customer.name);
    templatedMessage = templatedMessage.replace(/{service}/g, customer.service || 'our services');
    templatedMessage = templatedMessage.replace(/{time}/g, new Date().toLocaleTimeString());
    templatedMessage = templatedMessage.replace(/{userName}/g, 'Team');
    setMessage(templatedMessage);
  };

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Send WhatsApp to ${customer.name}`}>
      <div className="space-y-5">
        {/* Templates */}
        {whatsappTemplates.length > 0 && (
          <div>
            <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-3">
              Quick Templates
            </label>
            <div className="space-y-2">
              {whatsappTemplates.map((template) => (
                <button
                  key={template._id || template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    selectedTemplate === (template._id || template.id)
                      ? 'bg-primary-50 border border-primary-300'
                      : 'bg-secondary-50 hover:bg-secondary-100 border border-secondary-200'
                  }`}
                >
                  <p className="text-portal-body font-semibold text-secondary-900">{template.name}</p>
                  <p className="text-portal-tiny text-secondary-500 mt-1 truncate">{template.message.substring(0, 100)}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message Input */}
        <div>
          <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-3">
            Message
          </label>
          <textarea
            rows="6"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here... Use {customerName}, {service}, {time} as placeholders"
            className="w-full px-4 py-3 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none bg-white"
          />
        </div>

        {/* Character Count */}
        <div className="text-right text-portal-tiny text-secondary-400">
          {message.length} characters
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-700 font-medium hover:bg-secondary-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="px-5 py-2 bg-emerald-600 text-white rounded-lg text-portal-body font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            Send via WhatsApp
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default WhatsAppModal;