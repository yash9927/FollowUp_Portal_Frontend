import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFollowups } from '../../hooks/useFollowups';
import { useCustomers } from '../../hooks/useCustomers';
import Modal from '../../components/ui/Modal';
import FollowupForm from '../../components/followups/FollowupForm'; 

const Icons = {
  Plus: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
  Check: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>,
  Trash: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
  Clock: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
};

const FollowupsPage = () => {
  const { 
    todayFollowups, 
    upcomingFollowups, 
    overdueFollowups, 
    completedFollowups, 
    addFollowup,
    updateFollowup,
    completeFollowup, 
    deleteFollowup 
  } = useFollowups();

  // FIX: You must extract the customers array from the hook here!
  const { customers } = useCustomers();

  const [activeTab, setActiveTab] = useState('today');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const getActiveData = () => {
    switch(activeTab) {
      case 'today': return todayFollowups;
      case 'upcoming': return upcomingFollowups;
      case 'overdue': return overdueFollowups;
      case 'completed': return completedFollowups;
      default: return todayFollowups;
    }
  };

  const currentData = getActiveData();

  const handleSave = (taskData) => {
    if (selectedTask) {
      updateFollowup({ ...taskData, _id: selectedTask._id || selectedTask.id });
    } else {
      addFollowup(taskData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="w-full flex flex-col justify-start min-h-full p-6">
      
      {/* Header Area */}
      <div className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden mb-6">
        <div className="w-full bg-primary-900 px-6 py-4 flex justify-between items-center">
          <div className="text-lg font-bold text-white tracking-wide">
            Follow-up Tasks
          </div>
          <button 
            onClick={() => { setSelectedTask(null); setIsModalOpen(true); }}
            className="h-9 px-4 bg-white text-primary-800 rounded-lg text-sm font-semibold hover:bg-secondary-50 transition-all flex items-center gap-2 shadow-sm"
          >
            {Icons.Plus} Schedule Task
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-secondary-100 px-2 pt-2 bg-secondary-50">
          {[
            { id: 'today', label: 'Today', count: todayFollowups.length },
            { id: 'upcoming', label: 'Upcoming', count: upcomingFollowups.length },
            { id: 'overdue', label: 'Overdue', count: overdueFollowups.length },
            { id: 'completed', label: 'Completed', count: completedFollowups.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-3 text-sm font-semibold transition-colors ${
                activeTab === tab.id 
                  ? 'text-primary-600' 
                  : 'text-secondary-500 hover:text-secondary-700'
              }`}
            >
              {tab.label}
              <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                activeTab === tab.id ? 'bg-primary-100 text-primary-700' : 'bg-secondary-200 text-secondary-600'
              }`}>
                {tab.count}
              </span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTabFollowup"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {currentData.length > 0 ? (
            currentData.map((task) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={task._id || task.id}
                className="bg-white p-5 rounded-lg border border-secondary-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-base font-bold text-secondary-900">{task.customerName}</h3>
                    <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full uppercase tracking-wider ${
                      task.type === 'call' ? 'bg-blue-100 text-blue-700' :
                      task.type === 'meeting' ? 'bg-purple-100 text-purple-700' :
                      task.type === 'whatsapp' ? 'bg-green-100 text-green-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {task.type}
                    </span>
                  </div>
                  <div className="text-sm text-secondary-600 mb-2">{task.notes}</div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-secondary-500">
                    <span className="flex items-center gap-1">{Icons.Clock} {task.date} at {task.time}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-secondary-100">
                  {task.status !== 'completed' && (
                    <button 
                      onClick={() => completeFollowup(task)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-sm font-semibold transition-colors border border-emerald-200"
                    >
                      {Icons.Check} Complete
                    </button>
                  )}
                  <button 
                    onClick={() => { setSelectedTask(task); setIsModalOpen(true); }}
                    className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors border border-transparent hover:border-primary-100"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => deleteFollowup(task._id || task.id)}
                    className="p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors border border-transparent hover:border-red-100"
                  >
                    {Icons.Trash}
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center text-secondary-500 bg-white border border-secondary-200 rounded-lg border-dashed"
            >
              <div className="w-16 h-16 bg-secondary-50 rounded-full flex items-center justify-center mx-auto mb-3 text-secondary-400">
                {Icons.Check}
              </div>
              <p className="text-sm font-medium">No tasks found in this section.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedTask ? "Edit Task" : "Schedule New Task"}>
        <FollowupForm 
          followup={selectedTask}
          customers={customers} /* FIX: This line was missing! It passes the customers to the dropdown. */
          onCancel={() => setIsModalOpen(false)} 
          onSave={handleSave} 
        />
      </Modal>

    </div>
  );
};

export default FollowupsPage;