import React, { useState, useRef, useEffect } from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';

const DateRangePicker = ({ dateRange, onDateChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const presets = [
    { label: 'Last 7 Days', days: 7 },
    { label: 'Last 30 Days', days: 30 },
    { label: 'Last 90 Days', days: 90 },
    { label: 'This Year', days: 365 },
  ];

  const handlePreset = (days) => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    onDateChange({ startDate, endDate });
    setIsOpen(false);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-secondary-300 rounded-lg text-portal-body text-secondary-700 hover:bg-secondary-50 transition-colors"
      >
        <CalendarIcon className="h-4 w-4" />
        <span>{formatDate(dateRange.startDate)} - {formatDate(dateRange.endDate)}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white border border-secondary-200 rounded-lg shadow-lg z-10">
          <div className="p-3 border-b border-secondary-100">
            <p className="text-portal-label text-secondary-500 uppercase">Quick Select</p>
          </div>
          {presets.map((preset, index) => (
            <button
              key={index}
              onClick={() => handlePreset(preset.days)}
              className="w-full text-left px-4 py-2 text-portal-body text-secondary-700 hover:bg-secondary-50 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;