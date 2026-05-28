import React from 'react';
import logo from "../../assets/logo.png";
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MapPin, 
  GitFork,
  Bus,
  CalendarDays, 
  Banknote,
  Ticket, 
  Users, 
  IdCard,
  CreditCard,
  QrCode,
  History,
  TrendingUp,
  Layers,
  Activity,
  FolderKanban,
  UserCheck,
  X,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SidebarGroup from './SidebarGroup';

const InternalSidebar = ({ onClose, isMobile }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { isAdmin, isStaff, isDriver } = useAuth();

  const handleItemClick = () => {
    if (onClose) {
      onClose();
    }
  };

  // If the user is a DRIVER, render a simple flat sidebar without groups
  if (isDriver) {
    const driverItems = [
      {
        path: '/internal/driver/trips',
        name: 'Chuyến của tôi',
        icon: CalendarDays,
      },
      {
        path: '/internal/check-in',
        name: 'Soát vé',
        icon: QrCode,
      },
      {
        path: '/internal/me/profile',
        name: 'Tài khoản của tôi',
        icon: User,
      }
    ];

    return (
      <aside className="w-64 bg-primary text-white flex flex-col h-full shadow-2xl border-r border-primary-dark select-none">
        {/* Brand / Logo */}
        <div className="p-6 border-b border-primary-dark flex items-center justify-between">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold tracking-wider text-secondary">
              Quyền Chuyên
            </h2>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-light mt-0.5">
              Tài Xế Portal
            </span>
          </div>
          {isMobile && (
            <button 
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-primary-dark text-primary-light hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Flat navigation for drivers */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {driverItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPath.startsWith(item.path);

            return (
              <NavLink
                key={index}
                to={item.path}
                onClick={handleItemClick}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-secondary text-primary-dark shadow-lg font-semibold'
                    : 'text-primary-light hover:bg-primary-dark hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-primary-dark text-center text-xs text-primary-light/50">
          <p>© 2026 Quyền</p>
          <p className="mt-0.5">Tài Xế Portal v1.0</p>
        </div>
      </aside>
    );
  }

  // Otherwise, render the grouped accordion sidebar for Admin / Staff
  return (
    <aside className="w-64 bg-primary text-white flex flex-col h-full shadow-2xl border-r border-primary-dark select-none">
      {/* Brand / Logo */}
      <div className="p-6 border-b border-primary-dark flex items-center justify-between">
       <div className="flex items-center gap-3">
  <img
    src={logo}
    alt="Quyền Chuyên Logo"
    className="w-20 h-20 object-contain rounded-xl"
  />

  <div className="flex flex-col">
    <h2 className="text-xl font-bold tracking-wider text-secondary">
      Quyền Chuyên
    </h2>

    <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-light mt-0.5">
      Bán Vé Xe
    </span>
  </div>
</div>
        {isMobile && (
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-primary-dark text-primary-light hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Grouped Sidebar */}
      <nav className="flex-1 px-3 py-6 space-y-4 overflow-y-auto custom-scrollbar">
        {/* GROUP 1: TỔNG QUAN */}
        <SidebarGroup 
          title="Tổng quan" 
          icon={LayoutDashboard} 
          activePaths={['/internal', '/internal/admin/reports']}
        >
          <NavLink
            to="/internal"
            end
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive && currentPath === '/internal'
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Bảng điều khiển</span>
          </NavLink>
          
          <NavLink
            to="/internal/admin/reports"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <TrendingUp className="w-4 h-4" />
            <span>Thống kê / Báo cáo</span>
          </NavLink>
        </SidebarGroup>

        {/* GROUP 2: ĐIỀU HÀNH */}
        <SidebarGroup 
          title="Điều hành" 
          icon={Activity} 
          activePaths={['/internal/driver/trips', '/internal/check-in']}
        >
          <NavLink
            to="/internal/driver/trips"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <CalendarDays className="w-4 h-4" />
            <span>Điều hành chuyến</span>
          </NavLink>

          <NavLink
            to="/internal/check-in"
            end
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive && currentPath === '/internal/check-in'
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <QrCode className="w-4 h-4" />
            <span>Soát vé</span>
          </NavLink>

          <NavLink
            to="/internal/check-in/logs"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <History className="w-4 h-4" />
            <span>Lịch sử soát vé</span>
          </NavLink>
        </SidebarGroup>

        {/* GROUP 3: DANH MỤC */}
        <SidebarGroup 
          title="Danh mục" 
          icon={FolderKanban} 
          activePaths={[
            '/internal/admin/stations', 
            '/internal/admin/routes', 
            '/internal/admin/buses', 
            '/internal/admin/drivers',
            '/internal/admin/staff',
            '/internal/admin/trips',
            '/internal/admin/fares'
          ]}
        >
          <NavLink
            to="/internal/admin/stations"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <MapPin className="w-4 h-4" />
            <span>Quản lý bến xe</span>
          </NavLink>

          <NavLink
            to="/internal/admin/routes"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <GitFork className="w-4 h-4" />
            <span>Quản lý tuyến đường</span>
          </NavLink>

          <NavLink
            to="/internal/admin/buses"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <Bus className="w-4 h-4" />
            <span>Quản lý xe</span>
          </NavLink>

          <NavLink
            to="/internal/admin/drivers"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <IdCard className="w-4 h-4" />
            <span>Quản lý tài xế</span>
          </NavLink>

          <NavLink
            to="/internal/admin/staff"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <Users className="w-4 h-4" />
            <span>Quản lý nhân viên</span>
          </NavLink>

          <NavLink
            to="/internal/admin/trips"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <CalendarDays className="w-4 h-4" />
            <span>Quản lý chuyến xe</span>
          </NavLink>

          <NavLink
            to="/internal/admin/fares"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <Banknote className="w-4 h-4" />
            <span>Quản lý giá vé</span>
          </NavLink>
        </SidebarGroup>

        {/* GROUP 4: KINH DOANH */}
        <SidebarGroup 
          title="Kinh doanh" 
          icon={Layers} 
          activePaths={['/internal/admin/bookings', '/internal/admin/payments', '/internal/admin/tickets']}
        >
          <NavLink
            to="/internal/admin/bookings"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive || currentPath.startsWith('/internal/admin/bookings')
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <Ticket className="w-4 h-4" />
            <span>Quản lý đặt vé</span>
          </NavLink>

          <NavLink
            to="/internal/admin/payments"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <CreditCard className="w-4 h-4" />
            <span>Quản lý thanh toán</span>
          </NavLink>

          <NavLink
            to="/internal/admin/tickets"
            onClick={handleItemClick}
            className={({ isActive }) => 
              `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                  : 'text-primary-light hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <Ticket className="w-4 h-4" />
            <span>Quản lý vé</span>
          </NavLink>
        </SidebarGroup>

        {/* GROUP 5: HỆ THỐNG - Visible to ADMIN and STAFF */}
        {(isAdmin || isStaff) && (
          <SidebarGroup 
            title="Hệ thống" 
            icon={UserCheck} 
            activePaths={['/internal/admin/users', '/internal/me/profile']}
          >
            {isAdmin && (
              <NavLink
                to="/internal/admin/users"
                onClick={handleItemClick}
                className={({ isActive }) => 
                  `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                    isActive
                      ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                      : 'text-primary-light hover:bg-primary-dark hover:text-white'
                  }`
                }
              >
                <Users className="w-4 h-4" />
                <span>Quản lý người dùng</span>
              </NavLink>
            )}

            <NavLink
              to="/internal/me/profile"
              onClick={handleItemClick}
              className={({ isActive }) => 
                `flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${
                  isActive
                    ? 'bg-secondary text-primary-dark shadow-md font-semibold'
                    : 'text-primary-light hover:bg-primary-dark hover:text-white'
                }`
              }
            >
              <User className="w-4 h-4" />
              <span>Tài khoản của tôi</span>
            </NavLink>
          </SidebarGroup>
        )}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-primary-dark text-center text-xs text-primary-light/50">
        <p>© 2026 Quyền Chuyên bán vé xe</p>
        <p className="mt-0.5">Hệ Thống Nội Bộ v1.0</p>
      </div>
    </aside>
  );
};

export default InternalSidebar;
