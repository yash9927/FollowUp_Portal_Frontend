import React, { useState, useEffect } from 'react';
import { Input, Dropdown } from '../ui/FormElements';

const TemplateForm = ({ onSave, onCancel, template }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'whatsapp',
    message: '',
  });

  useEffect(() => {
    if (template) {
      setFormData({
        name: template.name,
        type: template.type,
        message: template.message,
      });
    }
  }, [template]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Template Name"
        name="name"
        placeholder="e.g., Initial Follow-up"
        required
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />

      <Dropdown
        label="Type"
        name="type"
        options={[
          { value: 'whatsapp', label: 'WhatsApp' },
          { value: 'email', label: 'Email' },
        ]}
        value={formData.type}
        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
      />

      <div>
        <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-2">
          Message Content *
        </label>
        <textarea
          name="message"
          rows="8"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Type your message here. Use placeholders: {customerName}, {service}, {time}, {userName}"
          className="w-full px-4 py-3 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none bg-white"
        />
        <p className="text-portal-tiny text-secondary-400 mt-2">
          Available placeholders: {'{customerName}'}, {'{service}'}, {'{time}'}, {'{userName}'}
        </p>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-700 font-medium hover:bg-secondary-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 bg-primary-600 text-white rounded-lg text-portal-body font-medium hover:bg-primary-700 transition-colors shadow-sm"
        >
          {template ? 'Update Template' : 'Save Template'}
        </button>
      </div>
    </form>
  );
};

export default TemplateForm;