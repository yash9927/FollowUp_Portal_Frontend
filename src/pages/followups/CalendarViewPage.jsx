import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useFollowups } from '../../hooks/useFollowups';
import { useCustomers } from '../../hooks/useCustomers';
import Modal from '../../components/ui/Modal';
import FollowupForm from '../../components/followups/FollowupForm';

const Icons = {
  ChevronLeft: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>,
  ChevronRight: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>,
  Plus: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
};

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarViewPage = () => {
  // 1. Fetch Global Data
  const { followups, addFollowup, updateFollowup } = useFollowups();
  const { customers } = useCustomers();

  // 2. Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // 3. Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null); // To auto-fill date when clicking a blank day

  // --- CALENDAR LOGIC ---
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  // Change Month Handlers
  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  const goToToday = () => setCurrentDate(new Date());

  // Group followups by date so the calendar can easily find them
  // Expected format: { "2026-03-25": [{task1}, {task2}] }
  const tasksByDate = useMemo(() => {
    const grouped = {};
    followups.forEach(task => {
      if (!grouped[task.date]) grouped[task.date] = [];
      grouped[task.date].push(task);
    });
    return grouped;
  }, [followups]);

  // Save Handler for the Modal
  const handleSave = (taskData) => {
    if (selectedTask) {
      updateFollowup({ ...taskData, _id: selectedTask._id || selectedTask.id });
    } else {
      addFollowup(taskData);
    }
    setIsModalOpen(false);
  };

  // Click Handlers
  const handleDayClick = (dateString) => {
    setSelectedTask(null);
    setSelectedDate(dateString); // Auto-fill this date in the form
    setIsModalOpen(true);
  };

  const handleTaskClick = (e, task) => {
    e.stopPropagation(); // Prevent triggering the Day click
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  // --- RENDER HELPERS ---
  const renderCells = () => {
    const cells = [];
    
    // 1. Empty cells before the 1st of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(<div key={`empty-${i}`} className="bg-secondary-50/50 border border-secondary-100 min-h-[120px]"></div>);
    }

    // 2. Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      // Format date to strictly match MongoDB YYYY-MM-DD
      const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      const isToday = new Date().toISOString().split('T')[0] === dateString;
      const dayTasks = tasksByDate[dateString] || [];

      cells.push(
        <div 
          key={day} 
          onClick={() => handleDayClick(dateString)}
          className={`bg-white border border-secondary-200 min-h-[120px] p-2 flex flex-col gap-1 transition-colors hover:bg-primary-50 cursor-pointer group relative`}
        >
          {/* Day Number Header */}
          <div className="flex justify-between items-start mb-1">
            <span className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full ${
              isToday ? 'bg-primary-600 text-white shadow-md' : 'text-secondary-700'
            }`}>
              {day}
            </span>
            {/* Quick Add Button (Appears on hover) */}
            <span className="opacity-0 group-hover:opacity-100 text-primary-500 hover:text-primary-700 transition-opacity p-1">
              {Icons.Plus}
            </span>
          </div>

          {/* Tasks Container */}
          <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {dayTasks.map((task) => (
              <div 
                key={task._id || task.id}
                onClick={(e) => handleTaskClick(e, task)}
                className={`text-xs px-2 py-1.5 rounded truncate font-medium border shadow-sm transition-all hover:brightness-95 ${
                  task.status === 'completed' ? 'bg-secondary-100 border-secondary-200 text-secondary-500 line-through' :
                  task.type === 'call' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                  task.type === 'meeting' ? 'bg-purple-50 border-purple-200 text-purple-700' :
                  task.type === 'whatsapp' ? 'bg-green-50 border-green-200 text-green-700' :
                  'bg-orange-50 border-orange-200 text-orange-700'
                }`}
                title={`${task.time} - ${task.customerName}`}
              >
                {task.time} {task.customerName}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return cells;
  };

  return (
    <div className="w-full flex flex-col justify-start min-h-full p-6">
      <motion.div 
        layout
        className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden flex flex-col h-[calc(100vh-8rem)]"
      >
        {/* Calendar Header */}
        <div className="w-full bg-primary-900 px-6 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-white tracking-wide w-48">
              {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h2>
            <div className="flex items-center bg-white/10 rounded-lg p-1">
              <button onClick={prevMonth} className="p-1.5 text-white hover:bg-white/20 rounded transition-colors">
                {Icons.ChevronLeft}
              </button>
              <button onClick={goToToday} className="px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/20 rounded transition-colors mx-1">
                Today
              </button>
              <button onClick={nextMonth} className="p-1.5 text-white hover:bg-white/20 rounded transition-colors">
                {Icons.ChevronRight}
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 text-xs font-medium text-white/80 mr-4 hidden md:flex">
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-blue-400"></div> Call</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-purple-400"></div> Meeting</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-green-400"></div> WhatsApp</span>
            </div>
            <button 
              onClick={() => { setSelectedTask(null); setSelectedDate(null); setIsModalOpen(true); }}
              className="h-9 px-4 bg-white text-primary-800 rounded-lg text-sm font-semibold hover:bg-secondary-50 transition-all flex items-center gap-2 shadow-sm"
            >
              {Icons.Plus} Add Task
            </button>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 bg-secondary-50 border-b border-secondary-200 shrink-0">
          {DAYS_OF_WEEK.map(day => (
            <div key={day} className="py-2 text-center text-xs font-bold text-secondary-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 flex-1 overflow-y-auto bg-secondary-100/50 gap-px">
          {renderCells()}
        </div>
      </motion.div>

      {/* Reusable Modal & Form */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedTask ? "Edit Task" : "Schedule Task"}>
        <FollowupForm 
          followup={selectedTask}
          customers={customers} 
          // If scheduling a new task from clicking a specific day, we pass that date in
          // (You will need to slightly update FollowupForm to accept a defaultDate prop if you want this to auto-fill)
          defaultDate={selectedDate} 
          onCancel={() => setIsModalOpen(false)} 
          onSave={handleSave} 
        />
      </Modal>
    </div>
  );
};

export default CalendarViewPage;