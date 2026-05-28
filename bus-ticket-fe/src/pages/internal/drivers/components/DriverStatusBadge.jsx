import React from 'react';

const DriverStatusBadge = ({ type, value }) => {
  if (type === 'active') {
    return (
      <span
        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
          value
            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
            : 'bg-gray-100 text-gray-800 border border-gray-200'
        }`}
      >
        {value ? 'Đang hoạt động' : 'Tạm ngưng'}
      </span>
    );
  }

  if (type === 'available') {
    return (
      <span
        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
          value
            ? 'bg-blue-100 text-blue-800 border border-blue-200'
            : 'bg-orange-100 text-orange-800 border border-orange-200'
        }`}
      >
        {value ? 'Sẵn sàng' : 'Đang bận'}
      </span>
    );
  }

  return null;
};

export default DriverStatusBadge;
