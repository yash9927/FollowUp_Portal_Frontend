import React, { useState } from 'react';
import { PhoneIcon } from '@heroicons/react/24/outline';
import Modal from '../ui/Modal';
import { Input } from '../ui/FormElements';
import { useCommunication } from '../../hooks/useCommunication';
import toast from 'react-hot-toast';

const CallButton = ({ customer, onLogged }) => {
  const [showNotes, setShowNotes] = useState(false);
  const [callNotes, setCallNotes] = useState('');
  const [callDuration, setCallDuration] = useState('');
  const [saving, setSaving] = useState(false);
  const { logCommunication } = useCommunication();

  const handleCall = () => {
    if (customer?.phone) {
      window.location.href = `tel:${customer.phone}`;
    }
    setShowNotes(true);
  };

  const handleSaveCallLog = async () => {
    const callLog = {
      customerId: customer.id ?? customer._id,
      customerName: customer.name,
      type: 'call',
      direction: 'outbound',
      duration: callDuration || null,
      notes: callNotes || null,
      date: new Date().toISOString(),
    };

    setSaving(true);
    try {
      await logCommunication(callLog).unwrap();
      toast.success('Call logged');
      onLogged?.();
      setShowNotes(false);
      setCallNotes('');
      setCallDuration('');
    } catch (e) {
      toast.error(typeof e === 'string' ? e : e?.message || 'Could not log call');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCall}
        className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-portal-body font-medium hover:bg-green-700 transition-all shadow-sm w-full"
      >
        <PhoneIcon className="h-4 w-4" />
        Call
      </button>

      <Modal isOpen={showNotes} onClose={() => setShowNotes(false)} title={`Log Call with ${customer.name}`}>
        <div className="space-y-5">
          <div>
            <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-3">
              Call Duration (optional)
            </label>
            <Input
              type="text"
              value={callDuration}
              onChange={(e) => setCallDuration(e.target.value)}
              placeholder="e.g. 15 min"
            />
          </div>

          <div>
            <label className="block text-portal-label text-secondary-500 uppercase tracking-wider mb-3">
              Call Notes
            </label>
            <textarea
              rows="5"
              value={callNotes}
              onChange={(e) => setCallNotes(e.target.value)}
              placeholder="What was discussed? Any next steps?"
              className="w-full px-4 py-3 border border-secondary-300 rounded-lg text-portal-body text-secondary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none bg-white"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              className="px-5 py-2 border border-secondary-300 rounded-lg text-portal-body text-secondary-700 font-medium hover:bg-secondary-50 transition-colors"
            >
              Skip
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveCallLog}
              className="px-5 py-2 bg-primary-600 text-white rounded-lg text-portal-body font-medium hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Save Call Log'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default CallButton;
