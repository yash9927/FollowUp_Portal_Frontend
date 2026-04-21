import React, { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import MessageTemplate from './MessageTemplate';
import TemplateForm from './TemplateForm';
import Modal from '../ui/Modal';

const TemplateManager = ({ templates = [], onAdd, onEdit, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleEdit = (template) => {
    setSelectedTemplate(template);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedTemplate(null);
    setIsModalOpen(true);
  };

  const handleSave = (templateData) => {
    if (selectedTemplate) {
      onEdit({ ...templateData, _id: selectedTemplate._id || selectedTemplate.id });
    } else {
      onAdd(templateData);
    }
    setIsModalOpen(false);
  };

  const whatsappTemplates = templates?.filter(t => t.type === 'whatsapp') || [];
  const emailTemplates = templates?.filter(t => t.type === 'email') || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="text-sm font-semibold text-secondary-800 uppercase tracking-wider">
          Message Templates
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition-all shadow-sm"
        >
          <PlusIcon className="h-4 w-4" />
          Add Template
        </button>
      </div>

      {whatsappTemplates.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-secondary-500 uppercase tracking-wider mb-3">
            WhatsApp Templates
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {whatsappTemplates.map((template) => (
              <MessageTemplate
                key={template._id || template.id}
                template={template}
                onEdit={handleEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}

      {emailTemplates.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-secondary-500 uppercase tracking-wider mb-3">
            Email Templates
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emailTemplates.map((template) => (
              <MessageTemplate
                key={template._id || template.id}
                template={template}
                onEdit={handleEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}

      {templates.length === 0 && (
        <div className="bg-secondary-50 rounded-lg p-8 text-center border border-secondary-200">
          <div className="text-sm text-secondary-500">
            No templates yet. Click "Add Template" to create your first template.
          </div>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedTemplate ? 'Edit Template' : 'Add Template'}>
        <TemplateForm
          onSave={handleSave}
          onCancel={() => setIsModalOpen(false)}
          template={selectedTemplate}
        />
      </Modal>
    </div>
  );
};

export default TemplateManager;