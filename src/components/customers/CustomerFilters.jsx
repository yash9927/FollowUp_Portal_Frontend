import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const statusOptions = [
  { value: '', label: 'All Statuses' },
  { value: 'lead', label: 'Lead' },
  { value: 'interested', label: 'Interested' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed', label: 'Closed' },
  { value: 'not-interested', label: 'Not Interested' },
];

const serviceOptions = [
  { value: '', label: 'All Services' },
  { value: 'Website Development', label: 'Website Development' },
  { value: 'Digital Marketing', label: 'Digital Marketing' },
  { value: 'Mobile App Development', label: 'Mobile App Development' },
  { value: 'Cloud Services', label: 'Cloud Services' },
  { value: 'IT Consulting', label: 'IT Consulting' },
];

const CustomerFilters = ({ filters, onFilterChange, onReset }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, phone, or email..."
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        <select
          value={filters.status}
          onChange={(e) => onFilterChange({ status: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        >
          {statusOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={filters.service}
          onChange={(e) => onFilterChange({ service: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        >
          {serviceOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      
      {filters.search || filters.status || filters.service ? (
        <div className="mt-3 flex justify-end">
          <button
            onClick={onReset}
            className="text-sm text-indigo-600 hover:text-indigo-800"
          >
            Clear filters
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default CustomerFilters;