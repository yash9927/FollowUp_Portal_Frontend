import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCommunication } from '../../hooks/useCommunication';
import { useCustomers } from '../../hooks/useCustomers';
import CommunicationHistoryList from '../../components/communication/CommunicationHistoryList';
import CommunicationFilters from '../../components/communication/CommunicationFilters';
import ExportCommunication from '../../components/communication/ExportCommunication';
import { FunnelIcon } from '@heroicons/react/24/outline';

const CommunicationHistoryPage = () => {
  const { communicationHistory } = useCommunication();
  const { customers } = useCustomers();
  const [filters, setFilters] = useState({
    customerId: '',
    type: '',
    direction: '',
    dateRange: { start: '', end: '' },
  });
  const [showFilters, setShowFilters] = useState(false);

  // Get unique customers for filter dropdown
  const customerOptions = customers.map((c) => ({
    id: c._id ?? c.id,
    name: c.name,
  }));

  // Filter history
  const filteredHistory = communicationHistory.filter((comm) => {
    // Filter by customer (IDs may be string or number from API)
    if (filters.customerId && String(comm.customerId) !== String(filters.customerId)) {
      return false;
    }
    // Filter by type
    if (filters.type && comm.type !== filters.type) {
      return false;
    }
    // Filter by direction
    if (filters.direction && comm.direction !== filters.direction) {
      return false;
    }
    // Filter by date range
    if (filters.dateRange.start) {
      const commDate = new Date(comm.date).toISOString().split('T')[0];
      if (commDate < filters.dateRange.start) return false;
    }
    if (filters.dateRange.end) {
      const commDate = new Date(comm.date).toISOString().split('T')[0];
      if (commDate > filters.dateRange.end) return false;
    }
    return true;
  });

  // Sort by date (newest first)
  const sortedHistory = [...filteredHistory].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  const handleResetFilters = () => {
    setFilters({
      customerId: '',
      type: '',
      direction: '',
      dateRange: { start: '', end: '' },
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 md:p-8 space-y-6"
    >
      {/* Symmetrical Portal Header */}
      <div className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
        <div className="w-full bg-primary-900 px-6  flex justify-between items-center">
          <div className="text-sm font-semibold py-3 text-white tracking-wide uppercase">
            Communication History
          </div>
        </div>

        <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
          <p className="text-portal-body text-secondary-500">
            Track all your customer interactions - calls, WhatsApp messages, and emails
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-700 font-medium hover:bg-secondary-50 transition-colors"
            >
              <FunnelIcon className="h-4 w-4" />
              Filters
              {(filters.customerId || filters.type || filters.direction || filters.dateRange.start || filters.dateRange.end) && (
                <span className="ml-1 w-2 h-2 bg-primary-600 rounded-full"></span>
              )}
            </button>
            <ExportCommunication history={sortedHistory} />
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <CommunicationFilters
          filters={filters}
          onFilterChange={setFilters}
          onReset={handleResetFilters}
          customers={customerOptions}
        />
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-secondary-200 p-4 text-center">
          <p className="text-portal-label text-secondary-500 uppercase">Total Communications</p>
          <p className="text-sm font-bold text-secondary-900 mt-1">{sortedHistory.length}</p>
        </div>
        <div className="bg-white rounded-lg border border-secondary-200 p-4 text-center">
          <p className="text-portal-label text-secondary-500 uppercase">Calls</p>
          <p className="text-sm font-bold text-green-600 mt-1">
            {sortedHistory.filter(c => c.type === 'call').length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-secondary-200 p-4 text-center">
          <p className="text-portal-label text-secondary-500 uppercase">WhatsApp</p>
          <p className="text-sm font-bold text-emerald-600 mt-1">
            {sortedHistory.filter(c => c.type === 'whatsapp').length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-secondary-200 p-4 text-center">
          <p className="text-portal-label text-secondary-500 uppercase">Emails</p>
          <p className="text-sm font-bold text-blue-600 mt-1">
            {sortedHistory.filter(c => c.type === 'email').length}
          </p>
        </div>
      </div>

      {/* Communication History List */}
      <CommunicationHistoryList history={sortedHistory} />
    </motion.div>
  );
};

export default CommunicationHistoryPage;