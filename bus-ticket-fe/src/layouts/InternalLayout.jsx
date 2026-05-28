import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import InternalSidebar from '../components/internal/InternalSidebar';
import InternalHeader from '../components/internal/InternalHeader';

const InternalLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans relative">
      {/* Mobile Sidebar Backdrop overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden animate-fade-in"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div 
        className={`fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <InternalSidebar 
          onClose={() => setIsSidebarOpen(false)} 
          isMobile={true} 
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Header with hamburger menu trigger */}
        <InternalHeader onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Content Wrapper */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in min-w-0">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default InternalLayout;
