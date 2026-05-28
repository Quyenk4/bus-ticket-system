import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon, Menu, ChevronDown, Settings } from 'lucide-react';

const InternalHeader = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/internal/login');
  };

  const getRoleBadgeColor = (roles) => {
    if (!roles) return 'bg-gray-100 text-gray-800';
    if (roles.includes('ADMIN')) return 'bg-purple-100 text-purple-800 border border-purple-200';
    if (roles.includes('STAFF')) return 'bg-blue-100 text-blue-800 border border-blue-200';
    if (roles.includes('DRIVER')) return 'bg-green-100 text-green-800 border border-green-200';
    return 'bg-gray-100 text-gray-800 border border-gray-200';
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Close dropdown on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigation = (path) => {
    setDropdownOpen(false);
    navigate(path);
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 shadow-sm select-none relative z-40">
      {/* Welcome Message / System Name */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          title="Mở menu điều hướng"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-gray-500 font-medium text-xs sm:text-sm hidden md:inline">Hệ thống quản trị</span>
        <span className="h-4 w-px bg-gray-300 hidden md:inline"></span>
        <span className="text-primary font-bold text-xs sm:text-sm tracking-wide truncate">QUYỀN CHUYÊN BÁN VÉ XE</span>
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-3 sm:gap-6">
        
        {/* Interactive Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
            aria-label="Menu tài khoản"
            className="flex items-center gap-2 sm:gap-3 p-1 rounded-xl hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 text-left"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary-light flex items-center justify-center text-primary border border-primary/20 shadow-sm shrink-0">
              <UserIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            
            <div className="flex flex-col text-right hidden sm:flex">
              <span className="text-xs sm:text-sm font-semibold text-gray-800 line-clamp-1">{user?.fullName || 'Người dùng'}</span>
              <div className="flex gap-1 justify-end mt-0.5">
                {user?.roles?.map((role, idx) => (
                  <span 
                    key={idx} 
                    className={`text-[8px] sm:text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${getRoleBadgeColor([role])}`}
                  >
                    {role === 'ADMIN' ? 'Quản trị' : role === 'STAFF' ? 'Nhân viên' : role === 'DRIVER' ? 'Tài xế' : 'Khách hàng'}
                  </span>
                ))}
              </div>
            </div>

            <ChevronDown className={`w-4 h-4 text-gray-400 hidden sm:block transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Floating Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-2xl shadow-xl py-2 animate-fade-in z-50 text-xs font-semibold text-gray-700">
              
              {/* Header Info for Mobile Card view inside Dropdown */}
              <div className="px-4 py-2 border-b border-gray-100 sm:hidden">
                <p className="text-sm font-bold text-gray-900 truncate">{user?.fullName || 'Người dùng'}</p>
                <p className="text-[10px] text-gray-400 truncate mt-0.5 font-mono">{user?.email}</p>
              </div>

              <button
                onClick={() => handleNavigation('/internal/me/profile')}
                className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
                role="menuitem"
              >
                <UserIcon className="w-4 h-4 text-gray-400" />
                <span>Tài khoản của tôi</span>
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 hover:bg-rose-50 flex items-center gap-2 text-rose-600 transition-colors border-t border-gray-100"
                role="menuitem"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default InternalHeader;
