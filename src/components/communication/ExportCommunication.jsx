import React, { useState } from 'react';
import { DocumentArrowDownIcon } from '@heroicons/react/24/outline';

const ExportCommunication = ({ history }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const exportToCSV = () => {
    setIsExporting(true);
    
    const headers = ['Date', 'Customer', 'Type', 'Direction', 'Duration', 'Notes', 'Message'];
    const rows = history.map(comm => [
      new Date(comm.date).toLocaleString(),
      comm.customerName || 'Unknown',
      comm.type.toUpperCase(),
      comm.direction === 'outbound' ? 'Outbound' : 'Inbound',
      comm.duration || '',
      comm.notes || '',
      comm.message || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `communication_history_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setIsExporting(false);
    setShowOptions(false);
  };

  const exportToPDF = () => {
    setIsExporting(true);
    // For PDF export, you would typically use a library like jspdf
    // For now, we'll just show an alert
    alert('PDF export will be available soon. Use CSV export for now.');
    setIsExporting(false);
    setShowOptions(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        disabled={isExporting}
        className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-portal-body font-medium hover:bg-primary-700 transition-colors shadow-sm"
      >
        <DocumentArrowDownIcon className="h-4 w-4" />
        {isExporting ? 'Exporting...' : 'Export'}
      </button>

      {showOptions && !isExporting && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setShowOptions(false)} />
          <div className="absolute right-0 mt-2 w-48 bg-white border border-secondary-200 rounded-lg shadow-lg z-20">
            <button
              onClick={exportToCSV}
              className="w-full text-left px-4 py-2 text-portal-body text-secondary-700 hover:bg-secondary-50 transition-colors"
            >
              Export as CSV
            </button>
            <button
              onClick={exportToPDF}
              className="w-full text-left px-4 py-2 text-portal-body text-secondary-700 hover:bg-secondary-50 transition-colors"
            >
              Export as PDF (Coming Soon)
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ExportCommunication;