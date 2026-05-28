import React from 'react';

const roleColors = {
  ADMIN: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  STAFF: 'bg-blue-50 text-blue-700 border-blue-200',
  DRIVER: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  CUSTOMER: 'bg-gray-50 text-gray-700 border-gray-200',
};

const UserRoleBadge = ({ role }) => {
  const style = roleColors[role] || 'bg-gray-50 text-gray-700 border-gray-200';
  return (
    <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${style} select-none`}>
      {role}
    </span>
  );
};

export default UserRoleBadge;
