import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Input, Dropdown, DatePicker } from '../ui/FormElements';
import { useMetaOptions } from '../../hooks/useMetaOptions';

export default function CustomerForm({ onCancel, onSave, customer }) {
  const { statuses, services, loading } = useMetaOptions();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    status: 'lead',
    nextFollowup: '',
    notes: '',
  });

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || '',
        phone: customer.phone || '',
        email: customer.email || '',
        service: customer.service || '',
        status: customer.status || 'lead',
        nextFollowup: customer.nextFollowup || '',
        notes: customer.notes || '',
      });
    }
  }, [customer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.service?.trim()) {
      toast.error('Please select a service');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col bg-white overflow-hidden">
      <div className="p-6 space-y-8">
        <div>
          <div className="text-xs font-semibold text-secondary-400 border-b border-secondary-100 pb-2 mb-6 uppercase tracking-wider">
            Customer Information
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
            <Input
              label="Full Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
            />
            <Input
              label="Phone Number"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
            />
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            <Dropdown
              label="Service Required"
              name="service"
              options={services}
              value={formData.service}
              onChange={handleChange}
              includeEmptyOption
              emptyLabel="Select service"
              disabled={loading}
              placeholder={loading ? 'Loading services…' : 'Select service'}
            />
            <Dropdown
              label="Status"
              name="status"
              options={statuses}
              value={formData.status}
              onChange={handleChange}
              disabled={loading}
              placeholder={loading ? 'Loading…' : 'Select status'}
            />
            <DatePicker
              label="Next Follow-up"
              name="nextFollowup"
              value={formData.nextFollowup}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-secondary-400 border-b border-secondary-100 pb-2 mb-4 uppercase tracking-wider">
            Internal Notes
          </div>
          <textarea
            name="notes"
            rows="4"
            placeholder="Add any specific details about this customer..."
            value={formData.notes}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-secondary-200 rounded-lg outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 resize-none bg-white text-sm text-secondary-700 transition-all"
          />
        </div>
      </div>

      <div className="px-6 py-4 bg-secondary-50 border-t border-secondary-200 flex gap-3 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="h-9 px-5 bg-white border border-secondary-300 text-secondary-700 rounded-lg text-sm font-semibold hover:bg-secondary-100 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="h-9 px-8 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 shadow-sm transition-colors disabled:opacity-50"
        >
          {customer ? 'Update Customer' : 'Save Customer'}
        </button>
      </div>
    </form>
  );
}
