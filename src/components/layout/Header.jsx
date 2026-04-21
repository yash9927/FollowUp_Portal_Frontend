import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import NotificationBell from '../notifications/NotificationBell';

const Icons = {
  Search: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>,
  Bell: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>,
  User: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
  LogOut: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
};

const menuVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.95, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.05, delayChildren: 0.1 } },
  exit: { opacity: 0, y: 10, scale: 0.95, transition: { duration: 0.2 } }
};
const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

const Header = ({ isPinned, onToggleSidebar }) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <header className="h-16 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 -ml-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
        >
          <motion.svg 
            animate={isPinned ? "open" : "closed"}
            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          >
            <motion.line x1="3" y1="12" x2="21" y2="12" variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }} transition={{ duration: 0.2 }} />
            <motion.line x1="3" y1="6" x2="21" y2="6" variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 6 } }} transition={{ duration: 0.3 }} />
            <motion.line x1="3" y1="18" x2="21" y2="18" variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -6 } }} transition={{ duration: 0.3 }} />
          </motion.svg>
        </button>
        <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
          {getGreeting()}, {user?.name || 'User'}
        </h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative flex items-center">
          <span className="absolute left-3 text-slate-400">{Icons.Search}</span>
          <motion.input
            type="text" 
            placeholder="Search customers, follow-ups..."
            onFocus={() => setIsSearchFocused(true)} 
            onBlur={() => setIsSearchFocused(false)}
            animate={{ 
              width: isSearchFocused ? '300px' : '220px',
              backgroundColor: isSearchFocused ? '#ffffff' : '#f1f5f9',
              borderColor: isSearchFocused ? '#818cf8' : 'transparent',
              boxShadow: isSearchFocused ? '0 0 0 4px rgba(99, 102, 241, 0.1)' : 'none'
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="h-10 pl-10 pr-4 rounded-full text-sm text-slate-700 outline-none border transition-colors placeholder:text-slate-400"
          />
          <AnimatePresence>
            {!isSearchFocused && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute right-3 px-1.5 py-0.5 rounded-md border border-slate-200 bg-white text-[10px] font-bold text-slate-400">⌘K</motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notification Bell - REPLACED the old bell button */}
        <NotificationBell />

        <div className="h-6 w-px bg-slate-200"></div>

        <div className="relative">
          <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-3 p-1 pr-2 rounded-full hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-sm shadow-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="hidden md:flex flex-col items-start mr-1">
              <span className="text-sm font-semibold text-slate-700 leading-none">{user?.name || 'User'}</span>
              <span className="text-sm text-slate-400">Admin</span>
            </div>
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                <motion.div variants={menuVariants} initial="hidden" animate="visible" exit="exit" className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 z-50 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <p className="text-sm font-bold text-slate-800">{user?.name || 'User'}</p>
                    <p className="text-sm text-slate-500 mt-0.5 font-medium">{user?.email || 'user@example.com'}</p>
                  </div>
                  <div className="p-2 flex flex-col gap-1">
                    <motion.button 
                      onClick={() => {
                        setIsProfileOpen(false);
                        // Navigate to profile page
                      }}
                      variants={itemVariants} 
                      className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-600 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
                    >
                      <span className="text-slate-400">{Icons.User}</span>View Profile
                    </motion.button>
                    <motion.button 
                      onClick={() => {
                        setIsProfileOpen(false);
                        // Navigate to notification settings
                      }}
                      variants={itemVariants} 
                      className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-600 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
                    >
                      <span className="text-slate-400">{Icons.Bell}</span>Notification Settings
                    </motion.button>
                  </div>
                 <div className="p-2 border-t border-slate-100">
  <motion.button 
    onClick={() => {
      setIsProfileOpen(false); // 1. Close the profile menu
      logout();                // 2. Clear Redux and LocalStorage
      navigate('/login');      // 3. Kick them back to the login screen
    }}
    variants={itemVariants} 
    className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
  >
    <span className="text-red-400">{Icons.LogOut}</span>Sign Out
  </motion.button>
</div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;