import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Menu,
  X,
  User,
  LogOut,
  ChevronRight,
  FileText,
  Sparkles,
} from 'lucide-react';
import logo from '../../assets/logo.png';

const getAvatarInitials = (name) => {
  if (!name) return 'U';

  const parts = name.trim().split(' ');

  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return (
    parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
  ).toUpperCase();
};

const CustomerHeader = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () =>
      document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/customer');
  };

  const isInternalRole = user?.roles?.some((role) =>
    ['ADMIN', 'STAFF', 'DRIVER'].includes(role)
  );

  const isCustomerRole = user?.roles?.includes('CUSTOMER');

  const navLinks = [
    { label: 'Trang chủ', path: '/customer' },
    { label: 'Tìm chuyến', path: '/customer/search' },
    { label: 'Vé của tôi', path: '/customer/me/tickets' },
    { label: 'Hỗ trợ', path: '/customer/support' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-blue-100/70 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_8px_24px_rgba(15,23,42,0.08)] py-3'
          : 'bg-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <Link to="/customer" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-blue-500/10 to-amber-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <img
                src={logo}
                alt="Quyền Chuyên Bán Vé Xe"
                className="relative h-11 w-auto object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="flex flex-col leading-none">
              <span className="text-xl md:text-2xl font-black tracking-tight bg-gradient-to-r from-blue-900 via-blue-700 to-amber-500 bg-clip-text text-transparent">
                <span className="md:hidden">Quyền Chuyên</span>
                <span className="hidden md:block">
                  Quyền Chuyên Bán Vé Xe
                </span>
              </span>

              <span className="hidden sm:flex items-center gap-1 mt-1 text-[11px] font-black uppercase tracking-[0.22em] text-amber-600">
                <Sparkles className="w-3 h-3" />
                Đặt vé nhanh chóng
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white border border-blue-100 rounded-full px-2 py-1.5 shadow-[0_4px_16px_rgba(30,64,175,0.08)]">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-[15px] font-bold transition-all duration-300 ${
                    active
                      ? 'text-blue-800 bg-blue-50 shadow-sm'
                      : 'text-slate-700 hover:text-blue-800 hover:bg-blue-50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/customer/login"
                  className="text-[15px] font-bold text-slate-700 hover:text-blue-800 transition-all px-4 py-2.5 rounded-2xl hover:bg-blue-50"
                >
                  Đăng nhập
                </Link>

                <Link
                  to="/customer/register"
                  className="bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white text-[15px] font-black py-2.5 px-6 rounded-2xl shadow-lg shadow-blue-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  Đăng ký
                </Link>
              </>
            ) : isInternalRole ? (
              <Link
                to="/internal"
                className="flex items-center gap-2 bg-gradient-to-r from-slate-900 to-blue-950 hover:from-slate-800 hover:to-blue-900 text-white text-sm font-bold py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Vào hệ thống quản trị</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            ) : isCustomerRole ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-3 group cursor-pointer p-1 pr-3 rounded-full bg-white border border-blue-100 hover:border-amber-300 hover:shadow-lg hover:shadow-blue-900/10 transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-700 to-amber-400 text-white flex items-center justify-center font-black text-sm shadow-md group-hover:scale-105 transition-transform">
                    {getAvatarInitials(user?.fullName)}
                  </div>

                  <div className="flex flex-col items-start">
                    <span className="text-[11px] text-slate-500 font-medium leading-none mb-1">
                      Xin chào,
                    </span>
                    <span className="text-sm font-black text-slate-800 leading-tight group-hover:text-blue-800 transition-colors">
                      {user?.fullName?.split(' ').pop() || 'Khách'}
                    </span>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-60 bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-4 border-b border-blue-50 bg-gradient-to-r from-blue-50 to-amber-50">
                      <p className="text-sm font-black text-slate-900 truncate">
                        {user?.fullName}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {user?.email}
                      </p>
                    </div>

                    <div className="py-2">
                      <Link
                        to="/customer/me/tickets"
                        className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-800 transition-colors"
                      >
                        <FileText className="w-4 h-4" />
                        Vé của tôi
                      </Link>

                      <Link
                        to="/customer/me/profile"
                        className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-800 transition-colors"
                      >
                        <User className="w-4 h-4" />
                        Hồ sơ cá nhân
                      </Link>
                    </div>

                    <div className="border-t border-blue-50 py-2">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-black text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Đăng xuất
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-blue-900 hover:bg-blue-50 rounded-2xl transition-colors border border-blue-100 bg-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            type="button"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-blue-100 shadow-2xl transition-all duration-300 origin-top overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-6 flex flex-col gap-2 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3.5 font-black rounded-2xl transition-all ${
                  active
                    ? 'text-blue-800 bg-blue-50 border border-blue-100'
                    : 'text-slate-800 hover:bg-blue-50 hover:text-blue-800'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="h-px bg-gradient-to-r from-transparent via-blue-100 to-transparent my-4 mx-2" />

          {!isAuthenticated ? (
            <div className="flex flex-col gap-3 px-2">
              <Link
                to="/customer/login"
                className="w-full py-3.5 text-center text-slate-800 font-black rounded-2xl hover:bg-blue-50 transition-colors border-2 border-blue-100"
              >
                Đăng nhập
              </Link>

              <Link
                to="/customer/register"
                className="w-full py-3.5 text-center bg-gradient-to-r from-blue-700 to-blue-900 text-white font-black rounded-2xl hover:from-blue-800 hover:to-blue-950 transition-all shadow-lg"
              >
                Đăng ký
              </Link>
            </div>
          ) : isInternalRole ? (
            <Link
              to="/internal"
              className="w-full py-4 px-4 bg-gradient-to-r from-slate-900 to-blue-950 text-white font-black rounded-2xl text-center shadow-md flex items-center justify-center gap-2"
            >
              <span>Vào hệ thống quản trị</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          ) : isCustomerRole ? (
            <div className="flex flex-col gap-3 px-2">
              <Link
                to="/customer/me/profile"
                className="flex items-center gap-4 p-4 rounded-3xl bg-gradient-to-r from-blue-50 to-amber-50 border border-blue-100 shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-700 to-amber-400 text-white flex items-center justify-center font-black text-lg shadow-md">
                  {getAvatarInitials(user?.fullName)}
                </div>

                <div>
                  <div className="text-xs text-amber-600 font-black uppercase tracking-wider mb-0.5">
                    Tài khoản
                  </div>
                  <div className="text-base font-black text-slate-900">
                    {user?.fullName}
                  </div>
                </div>
              </Link>

              <div className="grid grid-cols-2 gap-3 mt-2">
                <Link
                  to="/customer/me/tickets"
                  className="flex items-center justify-center gap-2 py-3 px-4 text-blue-800 bg-blue-50 font-black rounded-2xl hover:bg-blue-100 transition-colors"
                >
                  <FileText className="w-5 h-5" />
                  Vé của tôi
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 py-3 text-red-600 font-black rounded-2xl hover:bg-red-50 border border-red-100 transition-colors"
                  type="button"
                >
                  <LogOut className="w-5 h-5" />
                  Đăng xuất
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default CustomerHeader;