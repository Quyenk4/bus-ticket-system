import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  TrendingUp, 
  Users, 
  CalendarDays, 
  Ticket, 
  CreditCard, 
  QrCode, 
  Clock,
  Sparkles,
  ShieldCheck,
  BarChart3,
  Percent,
  Bus,
  RefreshCw,
  AlertCircle,
  Bell
} from 'lucide-react';
import reportApi from '../../api/reportApi';
import DashboardStatCard from '../../components/internal/DashboardStatCard';
import QuickActionCard from '../../components/internal/QuickActionCard';
import DashboardTripWidget from '../../components/internal/DashboardTripWidget';
import DashboardCheckInWidget from '../../components/internal/DashboardCheckInWidget';
import { formatCurrency, formatPercent, formatDateParam } from '../../utils/formatters';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const InternalDashboard = () => {
  const { user, isAdmin, isStaff, isDriver } = useAuth();
  const navigate = useNavigate();

  // Date and Time hook
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Summary API states
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(!isDriver);
  const [summaryError, setSummaryError] = useState(null);

  // Revenue chart API states
  const [revenueData, setRevenueData] = useState([]);
  const [revenueLoading, setRevenueLoading] = useState(!isDriver);
  const [revenueError, setRevenueError] = useState(null);

  // Fetch KPI dashboard summary
  const fetchDashboardSummary = async () => {
    try {
      setSummaryLoading(true);
      setSummaryError(null);
      const data = await reportApi.getDashboard();
      setSummary(data);
    } catch (err) {

      setSummaryError("Không thể tải thông tin tổng quan");
    } finally {
      setSummaryLoading(false);
    }
  };

  // Fetch 7-day revenue trend
  const fetchRevenueTrend = async () => {
    try {
      setRevenueLoading(true);
      setRevenueError(null);
      
      const today = new Date();
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 6);
      
      const dateFrom = formatDateParam(sevenDaysAgo);
      const dateTo = formatDateParam(today);
      
      const data = await reportApi.getRevenueReport({ dateFrom, dateTo, groupBy: 'DAILY' });
      setRevenueData(data || []);
    } catch (err) {

      setRevenueError("Không thể tải dữ liệu biểu đồ doanh thu");
    } finally {
      setRevenueLoading(false);
    }
  };

  useEffect(() => {
    if (!isDriver) {
      fetchDashboardSummary();
      fetchRevenueTrend();
    }
  }, [isDriver]);

  // Map 7-day revenue data safely for Recharts
  const formattedChartData = useMemo(() => {
    const list = revenueData?.items || [];
    if (!Array.isArray(list) || list.length === 0) return [];
    return list.map(item => ({
      name: item.label,
      'Doanh thu': Number(item.revenue) || 0,
      'Lượt giao dịch': item.paymentCount || 0
    }));
  }, [revenueData]);

  // Compile Quick Actions based on Role
  const quickActions = useMemo(() => {
    if (isAdmin) {
      return [
        {
          title: 'Tạo chuyến xe',
          description: 'Lên lịch trình chạy xe mới và phân bổ tài xế',
          icon: CalendarDays,
          onClick: () => navigate('/internal/admin/trips'),
          color: 'blue'
        },
        {
          title: 'Tạo booking',
          description: 'Mở màn đặt vé nhanh cho khách tại quầy',
          icon: Ticket,
          onClick: () => navigate('/internal/admin/bookings'),
          color: 'gold'
        },
        {
          title: 'Xem báo cáo',
          description: 'Xem chi tiết doanh thu, hiệu suất vận hành',
          icon: TrendingUp,
          onClick: () => navigate('/internal/admin/reports'),
          color: 'emerald'
        },
        {
          title: 'Quản lý người dùng',
          description: 'Thiết lập nhân viên, tài xế và quyền hạn hệ thống',
          icon: Users,
          onClick: () => navigate('/internal/admin/users'),
          color: 'indigo'
        }
      ];
    }
    
    if (isStaff) {
      return [
        {
          title: 'Tạo booking',
          description: 'Mở màn đặt vé nhanh cho khách hàng tại quầy',
          icon: Ticket,
          onClick: () => navigate('/internal/admin/bookings'),
          color: 'blue'
        },
        {
          title: 'Soát vé xe',
          description: 'Quét mã QR soát vé cho hành khách lên xe',
          icon: QrCode,
          onClick: () => navigate('/internal/check-in'),
          color: 'gold'
        },
        {
          title: 'Quản lý thanh toán',
          description: 'Kiểm tra trạng thái và xác nhận các giao dịch',
          icon: CreditCard,
          onClick: () => navigate('/internal/admin/payments'),
          color: 'emerald'
        }
      ];
    }

    if (isDriver) {
      return [
        {
          title: 'Chuyến của tôi',
          description: 'Xem danh sách các chuyến chạy được phân công',
          icon: CalendarDays,
          onClick: () => navigate('/internal/driver/trips'),
          color: 'blue'
        },
        {
          title: 'Soát vé nhanh',
          description: 'Quét mã soát vé trực tiếp trên điện thoại di động',
          icon: QrCode,
          onClick: () => navigate('/internal/check-in'),
          color: 'gold'
        }
      ];
    }

    return [];
  }, [isAdmin, isStaff, isDriver, navigate]);

  return (
    <div className="space-y-6">
      {/* 1. Welcoming Hero Banner */}
      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-24 translate-x-24 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-secondary text-primary-dark font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {isDriver ? 'Tài Xế Portal' : 'Hệ thống quản trị'}
              </span>
              <span className="text-xs text-primary-light/80 font-medium">
                ● Phiên làm việc trực tuyến
              </span>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Xin chào, {user?.fullName || 'Người dùng nội bộ'}!
            </h1>
            
            <p className="text-primary-light/95 max-w-xl text-xs sm:text-sm font-medium leading-relaxed">
              {isDriver 
                ? 'Chào mừng bạn quay trở lại. Chúc bạn có một ngày lái xe an toàn, vạn dặm bình an!' 
                : 'Chào mừng quay trở lại với trung tâm điều hành Quyền Chuyên. Giám sát hoạt động vận tải trong tầm tay.'}
            </p>
          </div>

          {/* Time & Live indicator widgets */}
          <div className="flex flex-col items-start md:items-end justify-center bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 self-start md:self-auto min-w-[200px]">
            <span className="text-[10px] font-bold text-primary-light/80 uppercase tracking-widest flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-secondary" />
              Thời gian hệ thống
            </span>
            <span className="text-lg sm:text-xl font-bold tracking-tight mt-1 text-white">
              {currentTime.toLocaleTimeString('vi-VN')}
            </span>
            <span className="text-xs text-primary-light/90 font-semibold mt-0.5">
              {currentTime.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Quick Actions Section */}
      {quickActions.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-extrabold text-gray-400 uppercase tracking-wider flex items-center gap-2 select-none">
            Thao tác nhanh
          </h2>
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${quickActions.length} gap-4`}>
            {quickActions.map((action, idx) => (
              <QuickActionCard 
                key={idx}
                title={action.title}
                description={action.description}
                icon={action.icon}
                onClick={action.onClick}
                color={action.color}
              />
            ))}
          </div>
        </div>
      )}

      {/* 3. KPI Statistics Grid (Blocked for DRIVER role) */}
      {!isDriver && (
        <div className="space-y-3">
          <div className="flex items-center justify-between select-none">
            <h2 className="text-sm font-extrabold text-gray-400 uppercase tracking-wider">
              Chỉ số vận hành hôm nay (KPIs)
            </h2>
            <button 
              onClick={fetchDashboardSummary}
              disabled={summaryLoading}
              className="text-xs font-bold text-primary hover:text-primary-dark flex items-center gap-1 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${summaryLoading ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
          </div>

          {summaryError ? (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <div className="text-sm font-medium">{summaryError}</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6">
              <DashboardStatCard 
                title="Doanh thu hôm nay" 
                value={summaryLoading ? '...' : formatCurrency(summary?.totalRevenueToday)}
                icon={CreditCard}
                color="blue"
              />
              <DashboardStatCard 
                title="Booking hôm nay" 
                value={summaryLoading ? '...' : summary?.totalBookingsToday || 0}
                icon={Ticket}
                color="gold"
              />
              <DashboardStatCard 
                title="Vé bán hôm nay" 
                value={summaryLoading ? '...' : summary?.totalTicketsSoldToday || 0}
                icon={TrendingUp}
                color="emerald"
              />
              <DashboardStatCard 
                title="Chuyến đang hoạt động" 
                value={summaryLoading ? '...' : summary?.totalActiveTrips || 0}
                icon={Bus}
                color="indigo"
              />
              <DashboardStatCard 
                title="Check-in hôm nay" 
                value={summaryLoading ? '...' : summary?.totalCheckedInToday || 0}
                icon={QrCode}
                color="violet"
              />
              <DashboardStatCard 
                title="Tỷ lệ lấp đầy hôm nay" 
                value={summaryLoading ? '...' : formatPercent(summary?.occupancyRateToday || 0)}
                icon={Percent}
                color="rose"
              />
            </div>
          )}
        </div>
      )}

      {/* 4. Live Command Center Feeds & Alerts */}
      {isDriver ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DashboardTripWidget />
          <div className="bg-gradient-to-br from-primary-light/5 to-secondary-light/5 rounded-2xl border border-gray-200/60 p-6 flex flex-col items-center justify-center text-center select-none h-[400px]">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary border border-gray-100 shadow-md mb-4 animate-bounce">
              <ShieldCheck className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-extrabold text-gray-800 text-base">Đã xác minh quyền tài xế</h3>
            <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed">
              Bạn đang ở giao diện tối giản của tài xế. Vui lòng quét soát vé hoặc xem danh sách chuyến di chuyển để phục vụ hành khách.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1 (lg:col-span-2): Operational feeds side-by-side */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DashboardTripWidget />
              <DashboardCheckInWidget />
            </div>
          </div>

          {/* Column 2 (lg:col-span-1): Alerts + Secondary Mini Chart */}
          <div className="lg:col-span-1 space-y-6">
            {/* Operational Alerts Card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3 select-none">
                <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">Cảnh báo vận hành hôm nay</h3>
                  <p className="text-[10px] text-gray-400 font-medium">Giám sát điểm nghẽn thời gian thực</p>
                </div>
              </div>

              {summaryLoading ? (
                <div className="space-y-3 py-1">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-10 bg-gray-50 rounded-xl animate-pulse"></div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3.5">
                  {/* Alert 1: Pending Payments */}
                  <button 
                    onClick={() => navigate('/internal/admin/payments')}
                    className="w-full flex items-center gap-3 p-3 bg-amber-50/40 hover:bg-amber-50 rounded-xl border border-amber-100/50 text-left transition-colors group"
                  >
                    <Clock className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />
                    <span className="text-xs font-semibold text-amber-800 leading-normal flex-1">
                      Có <span className="font-black underline">{summary?.totalPendingPayments || 0}</span> booking đang chờ thanh toán tại quầy.
                    </span>
                  </button>

                  {/* Alert 2: Trips Scheduled but Awaiting Boarding */}
                  <button 
                    onClick={() => navigate('/internal/admin/trips')}
                    className="w-full flex items-center gap-3 p-3 bg-blue-50/40 hover:bg-blue-50 rounded-xl border border-blue-100/50 text-left transition-colors group"
                  >
                    <Bus className="w-4.5 h-4.5 text-primary flex-shrink-0" />
                    <span className="text-xs font-semibold text-blue-800 leading-normal flex-1">
                      Có <span className="font-black underline">{Math.max(0, (summary?.totalTripsToday || 0) - (summary?.totalCompletedTripsToday || 0) - (summary?.totalActiveTrips || 0))}</span> chuyến xe chưa xuất bến / chờ chạy.
                    </span>
                  </button>

                  {/* Alert 3: Unchecked Tickets */}
                  <button 
                    onClick={() => navigate('/internal/check-in')}
                    className="w-full flex items-center gap-3 p-3 bg-rose-50/40 hover:bg-rose-50 rounded-xl border border-rose-100/50 text-left transition-colors group"
                  >
                    <Ticket className="w-4.5 h-4.5 text-rose-500 flex-shrink-0" />
                    <span className="text-xs font-semibold text-rose-800 leading-normal flex-1">
                      Còn <span className="font-black underline">{Math.max(0, (summary?.totalTicketsSoldToday || 0) - (summary?.totalCheckedInToday || 0))}</span> vé xe đã bán chưa soát lên xe.
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* Compact Revenue Trend Secondary Chart */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3">
              <div className="flex items-center justify-between select-none">
                <div>
                  <h4 className="font-bold text-gray-800 text-xs">Doanh thu 7 ngày qua</h4>
                  <p className="text-[9px] text-gray-400 font-medium">Xu hướng tăng trưởng đặt vé hàng tuần</p>
                </div>
                <button 
                  onClick={fetchRevenueTrend}
                  disabled={revenueLoading}
                  className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <RefreshCw className={`w-3 h-3 ${revenueLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              <div className="w-full min-w-0 overflow-hidden">
                {revenueLoading ? (
                  <div className="h-[120px] flex items-center justify-center bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
                    <RefreshCw className="w-4 h-4 animate-spin text-gray-300" />
                  </div>
                ) : revenueError ? (
                  <div className="h-[120px] flex items-center justify-center text-center p-2 bg-rose-50 rounded-xl">
                    <span className="text-[10px] text-rose-600 font-medium">Lỗi tải xu hướng</span>
                  </div>
                ) : formattedChartData.length === 0 ? (
                  <div className="h-[120px] flex items-center justify-center text-center p-2 bg-gray-50 rounded-xl">
                    <span className="text-[10px] text-gray-400 font-medium">Chưa có dữ liệu thống kê</span>
                  </div>
                ) : (
                  <div className="h-[120px] w-full min-w-0 pr-1">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={formattedChartData} margin={{ top: 5, right: 0, left: -30, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorRevenueMini" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#00468B" stopOpacity={0.25}/>
                            <stop offset="95%" stopColor="#00468B" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#F3F4F6" />
                        <XAxis 
                          dataKey="name" 
                          stroke="#D1D5DB" 
                          fontSize={9} 
                          tickLine={false} 
                          axisLine={false}
                        />
                        <YAxis 
                          stroke="#D1D5DB" 
                          fontSize={9} 
                          tickLine={false} 
                          axisLine={false}
                          tickFormatter={(val) => val >= 1000000 ? `${(val / 1000000).toFixed(0)}M` : formatCurrency(val)}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #E5E7EB', padding: '6px', fontSize: '10px' }}
                          formatter={(value) => [formatCurrency(value), "Doanh thu"]}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="Doanh thu" 
                          stroke="#00468B" 
                          strokeWidth={2}
                          fillOpacity={1} 
                          fill="url(#colorRevenueMini)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternalDashboard;
