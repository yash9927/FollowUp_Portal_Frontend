import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Header from './Header';

const MainLayout = () => {
  const [isPinned, setIsPinned] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const isExpanded = isPinned || isHovered;

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden font-sans">
      <Sidebar 
        isExpanded={isExpanded} 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      />
      <motion.div 
        layout 
        className="flex-1 flex flex-col h-screen overflow-hidden relative"
      >
        <Header 
          isPinned={isPinned} 
          onToggleSidebar={() => setIsPinned(!isPinned)} 
        />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4">
          <Outlet />
        </main>
      </motion.div>
    </div>
  );
};

export default MainLayout;