import React from 'react';
import { PhoneIcon, ChatBubbleLeftIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const CommunicationHistory = ({ history }) => {
  const getIcon = (type) => {
    switch(type) {
      case 'call': return <PhoneIcon className="h-4 w-4" />;
      case 'whatsapp': return <ChatBubbleLeftIcon className="h-4 w-4" />;
      case 'email': return <EnvelopeIcon className="h-4 w-4" />;
      default: return <ChatBubbleLeftIcon className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch(type) {
      case 'call': return 'bg-green-100 text-green-700';
      case 'whatsapp': return 'bg-emerald-100 text-emerald-700';
      case 'email': return 'bg-blue-100 text-blue-700';
      default: return 'bg-secondary-100 text-secondary-700';
    }
  };

  if (history.length === 0) {
    return (
      <div className="bg-secondary-50 rounded-lg p-8 text-center border border-secondary-200">
        <p className="text-portal-body text-secondary-500">No communication history yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {history.map((comm) => (
        <div key={comm.id} className="bg-white border border-secondary-200 rounded-lg p-4 hover:shadow-md transition-all">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-full ${getTypeColor(comm.type)}`}>
                {getIcon(comm.type)}
              </div>
              <span className={`text-portal-tiny font-medium px-2 py-0.5 rounded-full ${getTypeColor(comm.type)}`}>
                {comm.type.toUpperCase()}
              </span>
              <span className="text-portal-tiny text-secondary-400">
                {new Date(comm.date).toLocaleString()}
              </span>
            </div>
            <span className={`text-portal-tiny font-medium px-2 py-0.5 rounded-full ${
              comm.direction === 'outbound' ? 'bg-primary-100 text-primary-700' : 'bg-secondary-100 text-secondary-700'
            }`}>
              {comm.direction === 'outbound' ? 'Outbound' : 'Inbound'}
            </span>
          </div>
          
          {comm.type === 'call' && (
            <div className="mt-2">
              {comm.duration && (
                <p className="text-portal-tiny text-secondary-500">Duration: {comm.duration} minutes</p>
              )}
              {comm.notes && (
                <p className="text-portal-body text-secondary-700 mt-1">{comm.notes}</p>
              )}
            </div>
          )}
          
          {(comm.type === 'whatsapp' || comm.type === 'email') && (
            <div className="mt-2">
              {comm.subject && (
                <p className="text-portal-body font-semibold text-secondary-800">{comm.subject}</p>
              )}
              <p className="text-portal-body text-secondary-700 mt-1">{comm.message || comm.notes}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CommunicationHistory;