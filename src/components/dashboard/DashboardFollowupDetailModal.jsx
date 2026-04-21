import React, { useMemo, useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import { Input, Dropdown, DatePicker } from '../ui/FormElements';
import { useCustomers } from '../../hooks/useCustomers';
import { useMetaOptions } from '../../hooks/useMetaOptions';
import { useFollowups } from '../../hooks/useFollowups';
import { useCommunication } from '../../hooks/useCommunication';
import { getSuggestedNextFollowupDate } from '../../utils/followupDateSuggestions';
import {
  PhoneIcon,
  ChatBubbleLeftIcon,
  CheckCircleIcon,
  ClockIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

function digitsOnly(phone) {
  return String(phone || '').replace(/\D/g, '');
}

const DashboardFollowupDetailModal = ({ isOpen, onClose, followup }) => {
  const { allCustomers, updateCustomer } = useCustomers();
  const { completeFollowup } = useFollowups();
  const { getCustomerHistory } = useCommunication();

  const customer = useMemo(() => {
    if (!followup?.customerId) return null;
    const id = String(followup.customerId);
    return (
      allCustomers.find((c) => String(c._id || c.id) === id) || null
    );
  }, [followup, allCustomers]);

  const [status, setStatus] = useState('lead');
  const [nextFollowup, setNextFollowup] = useState('');

  useEffect(() => {
    if (customer) {
      setStatus(customer.status || 'lead');
      setNextFollowup(customer.nextFollowup || '');
    }
  }, [customer, followup]);

  const history = useMemo(() => {
    if (!followup?.customerId) return [];
    return getCustomerHistory(String(followup.customerId));
  }, [followup, getCustomerHistory]);

  if (!followup) return null;

  const phone = customer?.phone || '';
  const telHref = phone ? `tel:${phone}` : undefined;
  const waHref = phone
    ? `https://wa.me/${digitsOnly(phone)}?text=${encodeURIComponent(
        `Hi ${followup.customerName}, `
      )}`
    : undefined;

  const handleMarkDone = async () => {
    await completeFollowup(followup);
    onClose();
  };

  const handleSaveCustomerFields = (e) => {
    e.preventDefault();
    if (!customer) return;
    updateCustomer({
      ...customer,
      status,
      nextFollowup,
    });
  };

  const onStatusChange = (e) => {
    const v = e.target.value;
    setStatus(v);
    setNextFollowup((prev) => {
      if (prev && v === customer?.status) return prev;
      return getSuggestedNextFollowupDate(v);
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Today's task — ${followup.customerName}`}
    >
      <div className="max-w-2xl mx-auto w-full space-y-6 pb-4">
        <div className="flex flex-wrap gap-2 text-sm text-secondary-600">
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary-100 px-2 py-0.5 font-medium capitalize">
            {followup.type}
          </span>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="h-4 w-4" />
            {followup.date} at {followup.time}
          </span>
        </div>

        {followup.notes && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary-500 mb-2">
              Task notes
            </h3>
            <p className="text-sm text-secondary-800 whitespace-pre-wrap border border-secondary-100 rounded-lg p-3 bg-secondary-50/50">
              {followup.notes}
            </p>
          </div>
        )}

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary-500 mb-2">
            Contact
          </h3>
          <div className="space-y-2 text-sm">
            {phone && (
              <div className="flex items-center gap-2 text-secondary-800">
                <PhoneIcon className="h-4 w-4 text-secondary-400" />
                <a href={telHref} className="text-primary-700 font-medium hover:underline">
                  {phone}
                </a>
              </div>
            )}
            {customer?.email && (
              <p className="text-secondary-700">{customer.email}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {phone && (
            <>
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <PhoneIcon className="h-4 w-4" />
                Call
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
              >
                <ChatBubbleLeftIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </>
          )}
          <button
            type="button"
            onClick={handleMarkDone}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
          >
            <CheckCircleIcon className="h-4 w-4" />
            Mark done
          </button>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary-500 mb-2">
            Past interactions
          </h3>
          {history.length === 0 ? (
            <p className="text-sm text-secondary-500">No logged communications yet.</p>
          ) : (
            <ul className="space-y-2 max-h-40 overflow-y-auto text-sm border border-secondary-100 rounded-lg p-3 bg-white">
              {history.slice(0, 8).map((comm) => (
                <li key={comm._id || comm.id} className="flex gap-2 border-b border-secondary-50 pb-2 last:border-0">
                  <DocumentTextIcon className="h-4 w-4 shrink-0 text-secondary-400 mt-0.5" />
                  <div>
                    <span className="font-medium capitalize">{comm.type}</span>
                    <span className="text-secondary-500 text-xs ml-2">
                      {comm.date ? new Date(comm.date).toLocaleString() : ''}
                    </span>
                    {comm.message && (
                      <p className="text-secondary-700 mt-0.5 line-clamp-2">{comm.message}</p>
                    )}
                    {comm.notes && !comm.message && (
                      <p className="text-secondary-700 mt-0.5 line-clamp-2">{comm.notes}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {customer && (
          <form onSubmit={handleSaveCustomerFields} className="space-y-4 border-t border-secondary-200 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary-500">
              Update pipeline & next follow-up
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Dropdown
                label="Status"
                name="status"
                options={statuses}
                value={status}
                onChange={onStatusChange}
                disabled={metaLoading}
                placeholder={metaLoading ? 'Loading…' : 'Select status'}
              />
              <DatePicker
                label="Next follow-up"
                name="nextFollowup"
                value={nextFollowup}
                onChange={(e) => setNextFollowup(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-secondary-800 px-4 py-2 text-sm font-semibold text-white hover:bg-secondary-900"
            >
              Save customer updates
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
};

export default DashboardFollowupDetailModal;
