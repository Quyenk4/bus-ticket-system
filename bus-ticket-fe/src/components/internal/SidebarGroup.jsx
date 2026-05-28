import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const SidebarGroup = ({ title, icon: Icon, children, activePaths = [] }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Check if any of the activePaths match the current route
  const isChildActive = activePaths.some(path => {
    if (path === '/internal') {
      return currentPath === '/internal';
    }
    return currentPath.startsWith(path);
  });

  const [isOpen, setIsOpen] = useState(isChildActive);

  // Auto expand when active child changes
  useEffect(() => {
    if (isChildActive) {
      setIsOpen(true);
    }
  }, [currentPath, isChildActive]);

  return (
    <div className="space-y-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wider transition-all duration-200 ${
          isChildActive
            ? 'text-secondary bg-primary-dark/40 border-l-2 border-secondary pl-3.5'
            : 'text-primary-light/80 hover:bg-primary-dark/30 hover:text-white pl-4'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Icon className="w-4 h-4" />
          <span>{title}</span>
        </div>
        {isOpen ? (
          <ChevronDown className="w-3.5 h-3.5 opacity-60" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
        )}
      </button>
      
      {isOpen && (
        <div className="pl-3 py-1 space-y-1 border-l border-primary-light/10 ml-5 transition-all duration-300">
          {children}
        </div>
      )}
    </div>
  );
};

export default SidebarGroup;
