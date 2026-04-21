import React, { useState } from 'react';
import { PhoneIcon, ChatBubbleLeftIcon, EnvelopeIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const CommunicationHistoryList = ({ history }) => {
  const [expandedId, setExpandedId] = useState(null);

  const getIcon = (type) => {
    switch(type) {
      case 'call': return <PhoneIcon className="h-5 w-5" />;
      case 'whatsapp': return <ChatBubbleLeftIcon className="h-5 w-5" />;
      case 'email': return <EnvelopeIcon className="h-5 w-5" />;
      default: return <ChatBubbleLeftIcon className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type) => {
    switch(type) {
      case 'call': return 'bg-green-100 text-green-700 border-green-200';
      case 'whatsapp': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'email': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-secondary-100 text-secondary-700 border-secondary-200';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (history.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-secondary-200 p-12 text-center">
        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ChatBubbleLeftIcon className="h-8 w-8 text-secondary-400" />
        </div>
        <p className="text-portal-body text-secondary-500">No communication history found</p>
        <p className="text-portal-tiny text-secondary-400 mt-1">Make a call or send a WhatsApp message to log communication</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
        <div className="text-sm font-semibold text-white tracking-wide uppercase">
          Communication Log ({history.length} records)
        </div>
      </div>
      
      <div className="divide-y divide-secondary-100">
        {history.map((comm) => (
          <div key={comm.id} className="hover:bg-secondary-50 transition-colors">
            <div 
              className="px-6 py-4 flex items-center justify-between cursor-pointer"
              onClick={() => setExpandedId(expandedId === comm.id ? null : comm.id)}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-full ${getTypeColor(comm.type)}`}>
                  {getIcon(comm.type)}
                </div>
                <div>
                  <p className="text-portal-body font-semibold text-secondary-900">
                    {comm.customerName || 'Unknown Customer'}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`text-portal-tiny font-medium px-2 py-0.5 rounded-full ${getTypeColor(comm.type)}`}>
                      {comm.type.toUpperCase()}
                    </span>
                    <span className={`text-portal-tiny font-medium px-2 py-0.5 rounded-full ${
                      comm.direction === 'outbound' ? 'bg-primary-100 text-primary-700' : 'bg-secondary-100 text-secondary-700'
                    }`}>
                      {comm.direction === 'outbound' ? 'Outbound' : 'Inbound'}
                    </span>
                    <span className="text-portal-tiny text-secondary-400">
                      {formatDate(comm.date)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {comm.type === 'call' && comm.duration && (
                  <span className="text-portal-tiny text-secondary-500">
                    Duration: {comm.duration} min
                  </span>
                )}
                {expandedId === comm.id ? (
                  <ChevronUpIcon className="h-5 w-5 text-secondary-400" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5 text-secondary-400" />
                )}
              </div>
            </div>
            
            {/* Expanded Details */}
            {expandedId === comm.id && (
              <div className="px-6 pb-4 pt-0 border-t border-secondary-100 bg-secondary-50/50">
                {comm.type === 'call' && comm.notes && (
                  <div className="mt-3">
                    <p className="text-portal-label text-secondary-500 uppercase mb-1">Call Notes</p>
                    <p className="text-portal-body text-secondary-700 bg-white p-3 rounded-lg border border-secondary-200">
                      {comm.notes}
                    </p>
                  </div>
                )}
                
                {(comm.type === 'whatsapp' || comm.type === 'email') && comm.message && (
                  <div className="mt-3">
                    <p className="text-portal-label text-secondary-500 uppercase mb-1">Message</p>
                    <div className="bg-white p-3 rounded-lg border border-secondary-200">
                      <p className="text-portal-body text-secondary-700 whitespace-pre-wrap">
                        {comm.message}
                      </p>
                    </div>
                  </div>
                )}
                
                {comm.type === 'email' && comm.subject && (
                  <div className="mt-3">
                    <p className="text-portal-label text-secondary-500 uppercase mb-1">Subject</p>
                    <p className="text-portal-body font-medium text-secondary-800">
                      {comm.subject}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunicationHistoryList;