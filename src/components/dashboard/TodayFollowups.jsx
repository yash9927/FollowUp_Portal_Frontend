import React from 'react';
import { useFollowups } from '../../hooks/useFollowups';
import { CalendarIcon } from '@heroicons/react/24/outline';
import FollowupCard from '../followups/FollowupCard';

const TodayFollowups = () => {
  const { todayFollowups, completeFollowup, deleteFollowup } = useFollowups();

  if (todayFollowups.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md border border-secondary-100 p-12 text-center">
        <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CalendarIcon className="h-8 w-8 text-primary-500" />
        </div>
        <p className="text-secondary-500 text-lg">No follow-ups today! 🎉</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md border border-secondary-100 overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
        <h2 className="text-sm text-white uppercase tracking-wider">Today's Follow-ups</h2>
        <p className="text-primary-200 text-sm mt-1">{todayFollowups.length} tasks pending</p>
      </div>
      <div className="p-4 space-y-4">
        {todayFollowups.map((followup) => (
          <FollowupCard 
            key={followup._id || followup.id} 
            followup={followup} 
            compact={true} 
            onComplete={completeFollowup}
            onDelete={deleteFollowup}
          />
        ))}
      </div>
    </div>
  );
};

export default TodayFollowups;