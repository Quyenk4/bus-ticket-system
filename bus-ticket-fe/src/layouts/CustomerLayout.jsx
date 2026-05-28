import React from 'react';
import { Outlet } from 'react-router-dom';
import CustomerHeader from '../components/customer/CustomerHeader';
import CustomerFooter from '../components/customer/CustomerFooter';

const CustomerLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-primary/30 selection:text-primary-dark">
      <CustomerHeader />
      
      {/* Main Content Area - flex-1 pushes footer to bottom if content is short */}
      {/* Padding top 72px to account for fixed header height (approx 72px) */}
      <main className="flex-1 w-full pt-[72px]">
        <Outlet />
      </main>

      <CustomerFooter />
    </div>
  );
};

export default CustomerLayout;
