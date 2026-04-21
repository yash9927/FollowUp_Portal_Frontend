import React from 'react';
import { motion } from 'framer-motion';

// --- Management Buttons with Solid Backgrounds (Matches your Image) ---
export const EditButton = ({ onClick }) => (
  <button onClick={onClick} className="p-1.5 bg-[#17a2b8] text-white rounded hover:bg-[#138496] transition-colors shadow-sm">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
  </button>
);

export const ViewButton = ({ onClick }) => (
  <button onClick={onClick} className="p-1.5 bg-[#003d6b] text-white rounded hover:bg-[#002d50] transition-colors shadow-sm">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
  </button>
);

export const DeleteButton = ({ onClick }) => (
  <button onClick={onClick} className="p-1.5 bg-[#dc3545] text-white rounded hover:bg-[#c82333] transition-colors shadow-sm">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
  </button>
);

export const Table = ({ columns, data, actions }) => {
  return (
    <div className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden">
      <table className="w-full text-left border-collapse table-auto">
        <thead>
          <tr className="border-b border-secondary-200">
            {columns.map((col, idx) => (
              <th key={idx} className="py-2.5 px-4 text-[13px] font-bold text-secondary-700 whitespace-nowrap">
                <div className="flex items-center gap-1 uppercase tracking-tight">
                  {col.header}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-secondary-400"><path d="M7 15l5 5 5-5M7 9l5-5 5 5"/></svg>
                </div>
              </th>
            ))}
            {actions && <th className="py-2.5 px-4 text-[13px] font-bold text-secondary-700 uppercase text-center">Action</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-secondary-100">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-primary-50/20 transition-colors">
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="py-2 px-4 text-[13px] text-secondary-800">
                  {col.render ? col.render(row) : row[col.accessor]}
                </td>
              ))}
              {actions && (
                <td className="py-2 px-4">
                  <div className="flex items-center justify-center gap-1.5">
                    {actions(row)}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};