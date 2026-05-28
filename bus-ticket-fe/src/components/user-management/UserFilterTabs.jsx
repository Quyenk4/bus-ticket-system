import React from 'react';

const roles = ['all', 'ADMIN', 'STAFF', 'DRIVER', 'CUSTOMER'];
const statuses = ['all', 'ACTIVE', 'INACTIVE'];

const UserFilterTabs = ({ role, setRole, status, setStatus }) => (
  <div className="flex flex-wrap gap-4 mb-4">
    <div>
      <span className="mr-2 font-medium">Vai trò:</span>
      {roles.map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className={`px-3 py-1 rounded ${role === r ? 'bg-primary text-white' : 'bg-gray-200'}`}
        >
          {r === 'all' ? 'Tất cả' : r}
        </button>
      ))}
    </div>
    <div>
      <span className="mr-2 font-medium">Trạng thái:</span>
      {statuses.map((s) => (
        <button
          key={s}
          onClick={() => setStatus(s)}
          className={`px-3 py-1 rounded ${status === s ? 'bg-primary text-white' : 'bg-gray-200'}`}
        >
          {s === 'all' ? 'Tất cả' : s === 'ACTIVE' ? 'Kích hoạt' : 'Khóa'}
        </button>
      ))}
    </div>
  </div>
);

export default UserFilterTabs;
