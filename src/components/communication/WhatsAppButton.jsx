import React, { useState } from 'react';
import { ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import WhatsAppModal from './WhatsAppModal';
import { useCommunication } from '../../hooks/useCommunication';
import toast from 'react-hot-toast';

const WhatsAppButton = ({ customer, onLogged }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { logCommunication } = useCommunication();

  const formatPhoneForWhatsApp = (phone) => {
    let cleaned = String(phone || '').replace(/\D/g, '');
    if (!cleaned.startsWith('91') && cleaned.length === 10) {
      cleaned = `91${cleaned}`;
    }
    return cleaned;
  };

  const handleSend = async (message) => {
    const formattedPhone = formatPhoneForWhatsApp(customer.phone);
    const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    try {
      await logCommunication({
        customerId: customer.id ?? customer._id,
        customerName: customer.name,
        message,
        type: 'whatsapp',
        direction: 'outbound',
        date: new Date().toISOString(),
      }).unwrap();
      toast.success('WhatsApp message logged');
      onLogged?.();
    } catch (e) {
      toast.error(typeof e === 'string' ? e : e?.message || 'Could not log message');
    }

    setIsModalOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-portal-body font-medium hover:bg-emerald-700 transition-all shadow-sm w-full"
      >
        <ChatBubbleLeftIcon className="h-4 w-4" />
        WhatsApp
      </button>

      <WhatsAppModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSend={handleSend}
        customer={customer}
      />
    </>
  );
};

export default WhatsAppButton;
