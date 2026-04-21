import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { useCustomers } from '../../hooks/useCustomers';
import { useCommunication } from '../../hooks/useCommunication';
import { addFollowup } from '../../store/slices/followupSlice';
import { deleteCustomer } from '../../store/slices/customerSlice';
import CallButton from './CallButton';
import WhatsAppButton from './WhatsAppButton';
import EmailButton from './EmailButton';
import FollowupForm from '../followups/FollowupForm';
import Modal from '../ui/Modal';
import {
  ArrowLeftIcon,
  PencilIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarIcon,
  DocumentTextIcon,
  ChatBubbleLeftIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

const statusColors = {
  lead: 'bg-blue-100 text-blue-800',
  interested: 'bg-green-100 text-green-800',
  negotiation: 'bg-yellow-100 text-yellow-800',
  closed: 'bg-purple-100 text-purple-800',
  'not-interested': 'bg-gray-100 text-gray-800',
};

const CustomerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { customers } = useCustomers();
  const { communicationHistory } = useCommunication();

  const [customer, setCustomer] = useState(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const found = customers.find((c) => String(c._id || c.id) === String(id));
    if (found) {
      setCustomer(found);
      return;
    }
    if (customers.length > 0) {
      navigate('/customers');
    }
  }, [id, customers, navigate]);

  const timeline = useMemo(
    () =>
      communicationHistory.filter((c) => String(c.customerId) === String(id)),
    [id, communicationHistory]
  );

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;
    setDeleting(true);
    try {
      await dispatch(deleteCustomer(Number(customer._id || customer.id))).unwrap();
      toast.success('Customer deleted');
      navigate('/customers');
    } catch (e) {
      toast.error(e?.message || 'Could not delete');
    } finally {
      setDeleting(false);
    }
  };

  const handleScheduleFollowup = async (followupData) => {
    try {
      await dispatch(
        addFollowup({
          ...followupData,
          customerId: customer.id ?? customer._id,
          customerName: customer.name,
          status: 'pending',
        })
      ).unwrap();
      toast.success('Follow-up scheduled');
      setIsScheduleModalOpen(false);
    } catch (e) {
      toast.error(e?.message || 'Could not schedule follow-up');
    }
  };

  const getCommunicationIcon = (type) => {
    switch (type) {
      case 'call':
        return <PhoneIcon className="h-4 w-4" />;
      case 'whatsapp':
        return <ChatBubbleLeftIcon className="h-4 w-4" />;
      case 'email':
        return <EnvelopeIcon className="h-4 w-4" />;
      default:
        return <DocumentTextIcon className="h-4 w-4" />;
    }
  };

  if (!customer) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading…</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/customers" className="text-gray-400 hover:text-gray-600">
            <ArrowLeftIcon className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-sm font-bold text-gray-900">{customer.name}</h1>
            <div className="flex items-center mt-1 space-x-3">
              <span
                className={`px-2 py-1 text-sm font-medium rounded-full ${statusColors[customer.status] || 'bg-gray-100'}`}
              >
                {customer.status}
              </span>
              {customer.nextFollowup && (
                <span className="text-sm text-gray-500 flex items-center">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  Next follow-up: {customer.nextFollowup}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() =>
              navigate('/customers', { state: { focusCustomerId: customer._id || customer.id } })
            }
            className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            <PencilIcon className="h-5 w-5 mr-2" />
            Edit in list
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <PhoneIcon className="h-5 w-5 text-gray-400" />
                <span className="text-gray-700">{customer.phone}</span>
              </div>
              {customer.email && (
                <div className="flex items-center space-x-3">
                  <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">{customer.email}</span>
                </div>
              )}
              <div className="flex items-center space-x-3">
                <DocumentTextIcon className="h-5 w-5 text-gray-400" />
                <span className="text-gray-700">Service: {customer.service}</span>
              </div>
            </div>
          </div>

          {customer.notes && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{customer.notes}</p>
            </div>
          )}

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Communication History</h2>
            {timeline.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No communication history yet</p>
            ) : (
              <div className="space-y-4">
                {timeline.map((comm) => (
                  <div
                    key={comm._id || comm.id}
                    className="border-l-2 border-gray-200 pl-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-2 mb-2 flex-wrap">
                      <div
                        className={`p-1 rounded-full ${
                          comm.type === 'call'
                            ? 'bg-green-100'
                            : comm.type === 'whatsapp'
                              ? 'bg-emerald-100'
                              : 'bg-blue-100'
                        }`}
                      >
                        {getCommunicationIcon(comm.type)}
                      </div>
                      <span
                        className={`text-sm font-medium px-2 py-1 rounded-full ${
                          comm.type === 'call'
                            ? 'bg-green-100 text-green-800'
                            : comm.type === 'whatsapp'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {String(comm.type || '').toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-500">
                        {comm.date ? new Date(comm.date).toLocaleString() : ''}
                      </span>
                      <span
                        className={`text-sm px-2 py-1 rounded-full ${
                          comm.direction === 'outbound'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {comm.direction === 'outbound' ? 'Outbound' : 'Inbound'}
                      </span>
                    </div>
                    {comm.type === 'call' && (
                      <>
                        {comm.duration && (
                          <p className="text-sm text-gray-600">Duration: {comm.duration}</p>
                        )}
                        {comm.notes && <p className="text-sm text-gray-700 mt-1">{comm.notes}</p>}
                      </>
                    )}
                    {(comm.type === 'whatsapp' || comm.type === 'email') && (
                      <>
                        {comm.subject && (
                          <p className="text-sm font-medium text-gray-700">{comm.subject}</p>
                        )}
                        <p className="text-sm text-gray-600 mt-1">{comm.message || comm.notes}</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Quick Actions</h2>
            <p className="text-xs text-secondary-500 mb-4">
              Log calls, WhatsApp, and email here. These appear in Communication History and analytics.
            </p>
            <div className="space-y-3">
              <CallButton customer={customer} />
              <WhatsAppButton customer={customer} />
              <EmailButton customer={customer} />
              <button
                type="button"
                onClick={() => setIsScheduleModalOpen(true)}
                className="w-full flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
              >
                <CalendarIcon className="h-5 w-5 mr-2" />
                Schedule Follow-up
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Communications</span>
                <span className="text-lg font-semibold text-gray-900">{timeline.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Calls</span>
                <span className="text-lg font-semibold text-gray-900">
                  {timeline.filter((c) => c.type === 'call').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">WhatsApp</span>
                <span className="text-lg font-semibold text-gray-900">
                  {timeline.filter((c) => c.type === 'whatsapp').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Emails</span>
                <span className="text-lg font-semibold text-gray-900">
                  {timeline.filter((c) => c.type === 'email').length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        title="Schedule follow-up"
      >
        <FollowupForm
          followup={null}
          customers={[customer]}
          onCancel={() => setIsScheduleModalOpen(false)}
          onSave={handleScheduleFollowup}
        />
      </Modal>
    </div>
  );
};

export default CustomerDetailPage;
