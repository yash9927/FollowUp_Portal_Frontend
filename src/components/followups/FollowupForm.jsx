import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Input, DatePicker, Dropdown } from '../ui/FormElements';
import { useMetaOptions } from '../../hooks/useMetaOptions';

const FollowupForm = ({ onCancel, onSave, followup, customers = [] }) => {
  const { followupTypes, priorities, loading: metaLoading } = useMetaOptions();

  const [formData, setFormData] = useState({
    customerId: '',
    customerName: '',
    date: '',
    time: '12:00',
    type: 'call',
    priority: 'medium',
    notes: '',
  });

  useEffect(() => {
    if (followup) {
      setFormData({
        _id: followup._id || followup.id,
        customerId: followup.customerId || '',
        customerName: followup.customerName || '',
        date: followup.date || '',
        time: followup.time || '',
        type: followup.type || 'call',
        priority: followup.priority || 'medium',
        notes: followup.notes || '',
      });
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const defaultDate = tomorrow.toISOString().split('T')[0];

      setFormData({
        customerId: '',
        customerName: '',
        date: defaultDate,
        time: '12:00',
        type: 'call',
        priority: 'medium',
        notes: '',
      });
    }
  }, [followup]);

  const customerOptions = customers.map((c) => ({
    value: c._id || c.id,
    label: `${c.name} — ${c.phone}`,
  }));

  const handleField = (e) => {
    const { name, value } = e.target;
    if (name === 'customerId') {
      const selectedCustomer = customers.find((c) => (c._id || c.id) === value);
      setFormData((prev) => ({
        ...prev,
        customerId: value,
        customerName: selectedCustomer ? selectedCustomer.name : '',
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.customerId) {
      toast.error('Please select a customer');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Dropdown
          label="Customer"
          name="customerId"
          options={customerOptions}
          value={formData.customerId}
          onChange={handleField}
          includeEmptyOption
          emptyLabel="Choose a customer…"
          disabled={metaLoading}
          placeholder="Choose a customer…"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-2">
            Date *
          </label>
          <DatePicker name="date" required value={formData.date} onChange={handleField} />
        </div>
        <div>
          <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-2">
            Time *
          </label>
          <Input type="time" name="time" required value={formData.time} onChange={handleField} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Dropdown
            label="Planned channel (task type)"
            name="type"
            options={followupTypes}
            value={formData.type}
            onChange={handleField}
            disabled={metaLoading}
            placeholder={metaLoading ? 'Loading…' : 'Select type'}
          />
          <p className="text-[11px] text-secondary-500 leading-snug">
            Shown on your calendar and task list. To log a real call, WhatsApp, or email, use Quick Actions on the customer page or Communication History.
          </p>
        </div>
        <Dropdown
          label="Priority"
          name="priority"
          options={priorities}
          value={formData.priority}
          onChange={handleField}
          disabled={metaLoading}
          placeholder={metaLoading ? 'Loading…' : 'Select priority'}
        />
      </div>

      <div>
        <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-2">
          Notes / Reminders
        </label>
        <textarea
          name="notes"
          rows="4"
          value={formData.notes}
          onChange={handleField}
          placeholder="What needs to be discussed? Any specific points to cover?"
          className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none bg-white"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t border-secondary-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-700 font-medium hover:bg-secondary-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={metaLoading}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg text-portal-body font-medium hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50"
        >
          {followup ? 'Update Follow-up' : 'Schedule Follow-up'}
        </button>
      </div>
    </form>
  );
};

export default FollowupForm;
