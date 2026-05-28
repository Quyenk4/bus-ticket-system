import React, { useState, useEffect, useRef } from 'react';
import { Eye, Edit3, Lock, Unlock, KeyRound, UserCheck, MoreVertical, User, Phone, Mail, Calendar } from 'lucide-react';
import UserStatusBadge from './UserStatusBadge';
import UserRoleBadge from './UserRoleBadge';
import { formatDateTime } from '../../utils/formatters';

const UserTable = ({ 
  users, 
  loading, 
  onEdit, 
  onView, 
  onToggleStatus, 
  onResetPassword, 
  onChangeRole,
  currentUserId,
  adminCount
}) => {
  const [activeDropdownId, setActiveDropdownId] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (loading) {
    return (
      <div className="space-y-3 py-6">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex gap-4 p-4 bg-white border border-gray-200 rounded-2xl animate-pulse">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
            <div className="flex-1 space-y-2 py-1">
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500 font-medium shadow-sm select-none">
        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mx-auto mb-3">
          <User className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-gray-700">Không tìm thấy người dùng phù hợp</p>
        <p className="text-xs text-gray-400 mt-1">Vui lòng thay đổi từ khóa tìm kiếm hoặc điều chỉnh bộ lọc vai trò/trạng thái.</p>
      </div>
    );
  }

  const handleRoleChange = (userItem) => {
    const newRole = prompt('Nhập vai trò mới (ADMIN, STAFF, DRIVER, CUSTOMER):', userItem.role);
    if (newRole && newRole !== userItem.role) {
      onChangeRole(userItem, newRole);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="w-full select-none">
      {/* 1. Desktop & Tablet Responsive Table */}
      <div className="hidden md:block bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden min-w-0 w-full relative">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-200">
                <th className="px-6 py-4 font-bold text-gray-400 text-xs uppercase tracking-wider">Người dùng</th>
                <th className="px-6 py-4 font-bold text-gray-400 text-xs uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 font-bold text-gray-400 text-xs uppercase tracking-wider">Vai trò</th>
                <th className="px-6 py-4 font-bold text-gray-400 text-xs uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-4 font-bold text-gray-400 text-xs uppercase tracking-wider">Ngày tạo</th>
                <th className="px-6 py-4 font-bold text-gray-400 text-xs uppercase tracking-wider text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((userItem) => {
                const isSelf = userItem.userId === currentUserId;
                
                return (
                  <tr key={userItem.userId} className="hover:bg-gray-50/30 transition-colors">
                    {/* User profile with initials avatar */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full bg-primary-light flex items-center justify-center text-primary font-black text-xs border border-primary/10 flex-shrink-0`}>
                          {getInitials(userItem.fullName)}
                        </div>
                        <div>
                          <span className="font-bold text-gray-800 flex items-center gap-1.5">
                            {userItem.fullName}
                            {isSelf && (
                              <span className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-black uppercase">
                                Tôi
                              </span>
                            )}
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium block mt-0.5">
                            ID: {String(userItem.userId).substring(0, 8)}...
                          </span>
                        </div>
                      </div>
                    </td>
                    
                    {/* Email */}
                    <td className="px-6 py-4 text-gray-600 font-medium">{userItem.email}</td>
                    
                    {/* Role Badge */}
                    <td className="px-6 py-4">
                      <UserRoleBadge role={userItem.role} />
                    </td>
                    
                    {/* Status Pill */}
                    <td className="px-6 py-4">
                      <UserStatusBadge active={userItem.active} />
                    </td>
                    
                    {/* Created Date */}
                    <td className="px-6 py-4 text-gray-400 font-medium text-xs">
                      {formatDateTime(userItem.createdAt)}
                    </td>

                    {/* Actions Menu */}
                    <td className="px-6 py-4 text-right relative">
                      <button 
                        onClick={() => setActiveDropdownId(activeDropdownId === userItem.userId ? null : userItem.userId)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                        title="Tùy chọn thao tác"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Unified Popup Actions Dropdown */}
                      {activeDropdownId === userItem.userId && (
                        <div 
                          ref={dropdownRef}
                          className="absolute right-6 top-10 w-48 bg-white border border-gray-250 shadow-xl rounded-xl py-1.5 z-40 animate-slide-down text-left select-none"
                        >
                          <button
                            onClick={() => { onView(userItem.userId); setActiveDropdownId(null); }}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-gray-400" />
                            <span>Xem chi tiết</span>
                          </button>
                          <button
                            onClick={() => { onEdit(userItem.userId); setActiveDropdownId(null); }}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-gray-400" />
                            <span>Chỉnh sửa thông tin</span>
                          </button>
                          <button
                            onClick={() => { handleRoleChange(userItem); setActiveDropdownId(null); }}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                          >
                            <UserCheck className="w-3.5 h-3.5 text-gray-400" />
                            <span>Đổi vai trò</span>
                          </button>

                          <div className="border-t border-gray-100 my-1"></div>

                          {/* Danger Actions Section */}
                          <button
                            onClick={() => { onResetPassword(userItem); setActiveDropdownId(null); }}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-amber-600 hover:bg-amber-50/50 transition-colors cursor-pointer"
                          >
                            <KeyRound className="w-3.5 h-3.5" />
                            <span>Đặt lại mật khẩu</span>
                          </button>
                          <button
                            onClick={() => { onToggleStatus(userItem); setActiveDropdownId(null); }}
                            className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold ${
                              userItem.active 
                                ? 'text-rose-600 hover:bg-rose-50/50' 
                                : 'text-emerald-600 hover:bg-emerald-50/50'
                            } transition-colors cursor-pointer`}
                          >
                            {userItem.active ? (
                              <>
                                <Lock className="w-3.5 h-3.5" />
                                <span>Khóa tài khoản</span>
                              </>
                            ) : (
                              <>
                                <Unlock className="w-3.5 h-3.5" />
                                <span>Mở khóa tài khoản</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Mobile Responsive Card List (stacked) */}
      <div className="md:hidden space-y-4">
        {users.map((userItem) => {
          const isSelf = userItem.userId === currentUserId;
          
          return (
            <div 
              key={userItem.userId}
              className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center text-primary font-black text-xs border border-primary/10">
                    {getInitials(userItem.fullName)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm flex items-center gap-1.5">
                      {userItem.fullName}
                      {isSelf && (
                        <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-black">TÔI</span>
                      )}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-medium">ID: {String(userItem.userId).substring(0, 8)}...</span>
                  </div>
                </div>

                <div className="flex gap-1">
                  <UserRoleBadge role={userItem.role} />
                  <UserStatusBadge active={userItem.active} />
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-gray-50 text-xs text-gray-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  <span>{userItem.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>Tạo ngày: {formatDateTime(userItem.createdAt)}</span>
                </div>
              </div>

              {/* Mobile Action Buttons row */}
              <div className="flex items-center gap-2 pt-3 border-t border-gray-100 justify-end">
                <button
                  onClick={() => onView(userItem.userId)}
                  className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                  title="Xem chi tiết"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem</span>
                </button>
                <button
                  onClick={() => onEdit(userItem.userId)}
                  className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                  title="Chỉnh sửa"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Sửa</span>
                </button>
                <button
                  onClick={() => handleRoleChange(userItem)}
                  className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                  title="Vai trò"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Vai trò</span>
                </button>
                
                <span className="h-4 w-px bg-gray-200"></span>

                <button
                  onClick={() => onToggleStatus(userItem)}
                  className={`p-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    userItem.active 
                      ? 'bg-rose-50 hover:bg-rose-100/70 text-rose-600' 
                      : 'bg-emerald-50 hover:bg-emerald-100/70 text-emerald-600'
                  }`}
                  title={userItem.active ? 'Khóa' : 'Mở khóa'}
                >
                  {userItem.active ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UserTable;
