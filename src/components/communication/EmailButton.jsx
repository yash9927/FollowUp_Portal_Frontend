import React, { useState } from 'react';
import { EnvelopeIcon } from '@heroicons/react/24/outline';
import Modal from '../ui/Modal';
import { useCommunication } from '../../hooks/useCommunication';
import toast from 'react-hot-toast';

/**
 * Opens the mail client and logs an outbound email on the communication timeline.
 */
const EmailButton = ({ customer }) => {
  const { logCommunication } = useCommunication();
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);

  if (!customer?.email?.trim()) {
    return (
      <button
        type="button"
        disabled
        title="No email on file"
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-200 text-slate-500 rounded-lg text-portal-body font-medium cursor-not-allowed"
      >
        <EnvelopeIcon className="h-4 w-4" />
        Email (add address first)
      </button>
    );
  }

  const handleSend = async () => {
    if (!subject.trim() && !body.trim()) {
      toast.error('Add a subject or message to log this email');
      return;
    }
    setSaving(true);
    try {
      const mailto = `mailto:${encodeURIComponent(customer.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(mailto, '_blank', 'noopener,noreferrer');
      await logCommunication({
        customerId: customer.id ?? customer._id,
        customerName: customer.name,
        type: 'email',
        direction: 'outbound',
        subject: subject.trim() || null,
        message: body.trim() || null,
        date: new Date().toISOString(),
      }).unwrap();
      toast.success('Email logged');
      setOpen(false);
      setSubject('');
      setBody('');
    } catch (e) {
      toast.error(e?.message || 'Could not log email');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-portal-body font-medium hover:bg-blue-700 transition-all shadow-sm"
      >
        <EnvelopeIcon className="h-4 w-4" />
        Email
      </button>

      <Modal isOpen={open} onClose={() => setOpen(false)} title={`Email ${customer.name}`}>
        <div className="space-y-4">
          <p className="text-sm text-secondary-600">
            Your mail app will open. We will record this message on the communication timeline.
          </p>
          <div>
            <label className="block text-xs font-semibold text-secondary-500 uppercase mb-1">Subject</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-sm"
              placeholder="Subject line"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-secondary-500 uppercase mb-1">Message</label>
            <textarea
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-sm resize-none"
              placeholder="Email body (logged to history)"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 border border-secondary-300 rounded-lg text-sm font-medium text-secondary-700 hover:bg-secondary-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSend}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Open mail app & log'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default EmailButton;
