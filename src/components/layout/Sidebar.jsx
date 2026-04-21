import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const Icons = {
  // Increased width/height to 20 and strokeWidth to 2.5 for a "Bold" look
  Dashboard: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>,
  Users: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  Calendar: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
  Chart: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2M7 10l3-3 3 3 4-4"></path><path d="M17 10V4h-3"></path></svg>,
  Settings: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>,
  Chevron: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>,
  SubIcon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 10 20 15 15 20"></polyline><path d="M4 4v7a4 4 0 0 0 4 4h12"></path></svg>
};

const navigation = [
  { name: 'Dashboard', icon: Icons.Dashboard, path: '/dashboard' },
  { name: 'Customers', icon: Icons.Users, path: '/customers' },
  { name: 'Follow-ups', icon: Icons.Calendar, path: '/followups' },
  { name: 'Calendar', icon: Icons.Calendar, path: '/followups/calendar' },
  { name: 'Analytics', icon: Icons.Chart, path: '/analytics' },
  { name: 'Communication', icon: Icons.Users, path: '/communication/history' },
  { name: 'Templates', icon: Icons.Settings, path: '/settings/templates' },
  { name: 'Settings', icon: Icons.Settings, path: '/settings' },
];

const containerVariants = { hidden: { height: 0, opacity: 0 }, visible: { height: 'auto', opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { x: -20, opacity: 0 }, visible: { x: 0, opacity: 1 } };

const NavItem = ({ item, depth = 0, isExpanded }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  const isActive = location.pathname === item.path;
  const hasSubItems = item.subItems && item.subItems.length > 0;
  
  const paddingClass = !isExpanded ? 'justify-center px-0' : depth === 0 ? 'px-4' : depth === 1 ? 'pl-11 pr-4' : 'pl-16 pr-4';
  const isTopLevelOpen = depth === 0 && isOpen && isExpanded;

  const handleClick = () => {
    if (!isExpanded) return;
    if (hasSubItems) {
      setIsOpen(!isOpen);
    } else if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <div className="flex flex-col relative w-full mb-1">
      {depth === 0 && isActive && isExpanded && (
        <motion.div 
          layoutId="activeTabIndicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-md z-10" 
        />
      )}

      <motion.button
        onClick={handleClick}
        whileTap={{ scale: 0.98 }}
        className={`group relative flex w-full items-center justify-between py-2.5 text-sm font-semibold transition-all duration-200 ${paddingClass} ${
          isActive
            ? 'text-white bg-white/20 shadow-md rounded-lg' 
            : 'text-secondary-100/70 hover:bg-white/10 hover:text-white rounded-lg' 
        }`}
      >
        <div className="flex items-center gap-3">
          {item.icon && depth === 0 && (
            <span className="transition-colors flex-shrink-0 text-white group-hover:text-white flex items-center justify-center">
              {item.icon}
            </span>
          )}
          {!item.icon && depth > 0 && isExpanded && (
            <span className="text-secondary-300 group-hover:text-white transition-colors mt-0.5 flex-shrink-0">
              {Icons.SubIcon}
            </span>
          )}
          <AnimatePresence mode="wait">
            {isExpanded && (
              <motion.span 
                initial={{ opacity: 0, width: 0 }} 
                animate={{ opacity: 1, width: 'auto' }} 
                exit={{ opacity: 0, width: 0 }}
                className="tracking-wide whitespace-nowrap overflow-hidden"
              >
                {item.name}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        {hasSubItems && isExpanded && (
          <motion.div animate={{ rotate: isOpen ? -180 : 0 }} className={`${isTopLevelOpen ? 'text-white' : 'text-secondary-400 group-hover:text-white'}`}>
            {Icons.Chevron}
          </motion.div>
        )}
      </motion.button>

      <AnimatePresence initial={false}>
        {hasSubItems && isOpen && isExpanded && (
          <motion.div variants={containerVariants} initial="hidden" animate="visible" exit="hidden" className="overflow-hidden">
            <div className="py-1 flex flex-col gap-0.5">
              {item.subItems.map((subItem, idx) => (
                <motion.div key={idx} variants={itemVariants}>
                  <NavItem item={subItem} depth={depth + 1} isExpanded={isExpanded} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Sidebar = ({ isExpanded, onMouseEnter, onMouseLeave }) => {
  return (
    <motion.aside 
      animate={{ width: isExpanded ? 260 : 80 }} 
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} 
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="flex h-screen flex-col border-r border-primary-800 bg-primary-900 shadow-[1px_0_15px_rgba(0,0,0,0.1)] z-50 overflow-hidden flex-shrink-0"
    >
      <div className={`flex h-16 items-center border-b border-primary-800 transition-all duration-300 ${isExpanded ? 'px-6' : 'justify-center'}`}>
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 flex-shrink-0 rounded-lg bg-primary-800 flex items-center justify-center shadow-md border border-primary-700">
            <span className="text-white font-bold text-xs tracking-widest">CF</span>
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: -10 }}
                className="text-sm font-bold text-white tracking-widest uppercase whitespace-nowrap"
              >
                FOLLOWUP
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto py-6 flex flex-col px-3 custom-scrollbar overflow-x-hidden">
        {navigation.map((item, index) => (
          <NavItem key={index} item={item} isExpanded={isExpanded} />
        ))}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;