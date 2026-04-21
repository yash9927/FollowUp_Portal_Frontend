import React from 'react';
import { 
  PhoneIcon, 
  ChatBubbleLeftIcon, 
  EnvelopeIcon,
  CheckCircleIcon,
  CalendarIcon,
  XCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { PRIORITY_STYLES } from '../../constants/options';

const typeIcons = {
  call: PhoneIcon,
  whatsapp: ChatBubbleLeftIcon,
  email: EnvelopeIcon,
};

const FollowupCard = ({ followup, onComplete, onReschedule, onDelete, compact = false }) => {
  const Icon = typeIcons[followup.type] || PhoneIcon;
  const style = PRIORITY_STYLES[followup.priority] || PRIORITY_STYLES.medium;
  const isCompleted = followup.status === 'completed';
  const isOverdue = new Date(followup.date) < new Date() && !isCompleted;

  return (
    <div className={`bg-white rounded-lg shadow-md border border-secondary-100 overflow-hidden hover:shadow-lg transition-all duration-300 ${style.border}`}>
      <div className={compact ? "p-3" : "p-5"}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${style.bg}`}>
              <Icon className={`h-5 w-5 ${style.text}`} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-secondary-900">{followup.customerName}</h3>
              {!compact && (
                <p className="text-sm text-secondary-500 mt-0.5">
                  {followup.type.charAt(0).toUpperCase() + followup.type.slice(1)}
                </p>
              )}
            </div>
          </div>
          <span className={`px-2 py-1 text-sm font-medium rounded-full ${style.badge}`}>
            {followup.priority}
          </span>
        </div>

        <div className="flex items-center space-x-4 mb-3 text-sm text-secondary-500">
          <div className="flex items-center space-x-1">
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>{followup.date}</span>
          </div>
          <div className="flex items-center space-x-1">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>{followup.time}</span>
          </div>
        </div>

        {!compact && followup.notes && (
          <p className="text-sm text-secondary-600 mb-4 line-clamp-2">
            {followup.notes}
          </p>
        )}

        <div className="flex items-center justify-end space-x-2 pt-3 border-t border-secondary-100">
          {!isCompleted ? (
            <>
              <button
                onClick={() => onComplete(followup)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                <CheckCircleIcon className="h-3.5 w-3.5" />
                Complete
              </button>
              {!compact && (
                <button
                  onClick={() => onReschedule(followup)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  <CalendarIcon className="h-3.5 w-3.5" />
                  Reschedule
                </button>
              )}
            </>
          ) : (
            <span className="text-sm text-green-600 font-medium flex items-center gap-1">
              <CheckCircleIcon className="h-3.5 w-3.5" />
              Done
            </span>
          )}
          <button onClick={() => onDelete(followup._id || followup.id)} className="p-1.5 text-secondary-400 hover:text-red-600">
            <XCircleIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FollowupCard;