import React from 'react';
const CommunicationFilters = ({ filters, onFilterChange, onReset, customers }) => {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const handleDateChange = (type, value) => {
    onFilterChange({
      ...filters,
      dateRange: { ...filters.dateRange, [type]: value }
    });
  };

  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm text-secondary-800 uppercase tracking-wider">Filter Communications</h3>
        <button
          onClick={onReset}
          className="text-portal-tiny text-primary-600 hover:text-primary-700 font-medium"
        >
          Reset All
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div>
          <label className="block text-portal-label text-secondary-500 uppercase mb-2">Customer</label>
          <select
            value={filters.customerId}
            onChange={(e) => handleChange('customerId', e.target.value)}
            className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
          >
            <option value="">All Customers</option>
            {customers.map((customer) => (
              <option key={customer.id} value={String(customer.id)}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-portal-label text-secondary-500 uppercase mb-2">Type</label>
          <select
            value={filters.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
          >
            <option value="">All Types</option>
            <option value="call">Call</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </select>
        </div>

        <div>
          <label className="block text-portal-label text-secondary-500 uppercase mb-2">Direction</label>
          <select
            value={filters.direction}
            onChange={(e) => handleChange('direction', e.target.value)}
            className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
          >
            <option value="">All</option>
            <option value="outbound">Outbound</option>
            <option value="inbound">Inbound</option>
          </select>
        </div>

        <div>
          <label className="block text-portal-label text-secondary-500 uppercase mb-2">Date Range</label>
          <div className="flex gap-2">
            <input
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => handleDateChange('start', e.target.value)}
              className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="From"
            />
            <span className="text-secondary-400 self-center">-</span>
            <input
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => handleDateChange('end', e.target.value)}
              className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="To"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunicationFilters;