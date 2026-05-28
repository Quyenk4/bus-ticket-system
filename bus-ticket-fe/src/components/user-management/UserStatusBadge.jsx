import React from 'react';

const UserStatusBadge = ({ active }) => {
  const label = active ? 'Hoạt động' : 'Đã khóa';
  const style = active 
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
    : 'bg-rose-50 text-rose-700 border-rose-200';
  return (
    <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${style} select-none`}>
      {label}
    </span>
  );
};

export default UserStatusBadge;
