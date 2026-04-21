import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, EditButton, ViewButton, DeleteButton } from '../ui/Table';

const statusColors = {
  lead: 'bg-blue-100 text-blue-700',
  interested: 'bg-green-100 text-green-700',
  negotiation: 'bg-yellow-100 text-yellow-700',
  closed: 'bg-purple-100 text-purple-700',
  'not-interested': 'bg-gray-100 text-gray-700',
};

const CustomerTable = ({ customers, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const handleViewCustomer = (customer) => {
    navigate(`/customers/${customer._id || customer.id}`);
  };

  const columns = [
    {
      header: 'Customer',
      render: (row) => <div className="font-medium text-secondary-900">{row.name}</div>,
    },
    {
      header: 'Contact',
      render: (row) => (
        <div>
          <div className="text-secondary-900">{row.phone}</div>
          {row.email && (
            <div className="text-secondary-500 text-portal-tiny mt-0.5">{row.email}</div>
          )}
        </div>
      ),
    },
    {
      header: 'Service',
      accessor: 'service',
    },
    {
      header: 'Status',
      render: (row) => (
        <span className={`px-2 py-1 text-portal-tiny font-medium rounded-full ${statusColors[row.status]}`}>
          {row.status}
        </span>
      ),
    },
    {
      header: 'Next Follow-up',
      render: (row) => row.nextFollowup || '—',
    },
  ];

  const actions = (row) => (
    <>
      <ViewButton onClick={() => handleViewCustomer(row)} />
      <EditButton onClick={() => onEdit(row)} />
      <DeleteButton onClick={() => onDelete(row._id || row.id)} />
    </>
  );

  return <Table columns={columns} data={customers} actions={actions} />;
};

export default CustomerTable;
