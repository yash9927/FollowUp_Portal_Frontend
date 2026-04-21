import React, { useState } from 'react';
import { DocumentArrowDownIcon } from '@heroicons/react/24/outline';

const ExportReport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = (format) => {
    setIsExporting(true);
    setTimeout(() => {
      alert(`Exporting report as ${format.toUpperCase()}...`);
      setIsExporting(false);
      setIsOpen(false);
    }, 1000);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isExporting}
        className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-portal-body font-medium hover:bg-primary-700 transition-colors shadow-sm"
      >
        <DocumentArrowDownIcon className="h-4 w-4" />
        {isExporting ? 'Exporting...' : 'Export Report'}
      </button>

      {isOpen && !isExporting && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-48 bg-white border border-secondary-200 rounded-lg shadow-lg z-20">
            <button
              onClick={() => handleExport('pdf')}
              className="w-full text-left px-4 py-2 text-portal-body text-secondary-700 hover:bg-secondary-50 transition-colors"
            >
              Export as PDF
            </button>
            <button
              onClick={() => handleExport('excel')}
              className="w-full text-left px-4 py-2 text-portal-body text-secondary-700 hover:bg-secondary-50 transition-colors"
            >
              Export as Excel
            </button>
            <button
              onClick={() => handleExport('csv')}
              className="w-full text-left px-4 py-2 text-portal-body text-secondary-700 hover:bg-secondary-50 transition-colors"
            >
              Export as CSV
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ExportReport;