import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { 
  DollarSign, 
  Ticket, 
  Bus, 
  Calendar, 
  Users, 
  TrendingUp, 
  CheckCircle,
  Filter,
  RefreshCw,
  AlertTriangle,
  FileText,
  Percent,
  ListTodo
} from 'lucide-react';
import reportApi from '../../../api/reportApi';
import { formatCurrency, formatPercent, formatDateTime } from '../../../utils/formatters';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';

const ReportDashboardPage = () => {
  // 1. Centralized Tab State
  const [activeTab, setActiveTab] = useState('overview');

  // Helper date generators
  const getTodayStr = () => new Date().toISOString().split('T')[0];
  const getFirstDayOfMonthStr = () => {
    const date = new Date();
    return new Date(date.getFullYear(), date.getMonth(), 2).toISOString().split('T')[0];
  };
  const getLastDayOfMonthStr = () => {
    const date = new Date();
    return new Date(date.getFullYear(), date.getMonth() + 1, 1).toISOString().split('T')[0];
  };

  // 2. Persistent Tab Filter States
  const [revenueFilters, setRevenueFilters] = useState({
    dateFrom: getFirstDayOfMonthStr(),
    dateTo: getLastDayOfMonthStr(),
    groupBy: 'DAILY'
  });
  const [revenueInputs, setRevenueInputs] = useState({ ...revenueFilters });

  const [tripFilters, setTripFilters] = useState({
    dateFrom: getFirstDayOfMonthStr(),
    dateTo: getLastDayOfMonthStr(),
    status: ''
  });
  const [tripInputs, setTripInputs] = useState({ ...tripFilters });

  const [ticketFilters, setTicketFilters] = useState({
    dateFrom: getFirstDayOfMonthStr(),
    dateTo: getLastDayOfMonthStr()
  });
  const [ticketInputs, setTicketInputs] = useState({ ...ticketFilters });

  const [topRouteFilters, setTopRouteFilters] = useState({
    dateFrom: getFirstDayOfMonthStr(),
    dateTo: getLastDayOfMonthStr(),
    limit: 5
  });
  const [topRouteInputs, setTopRouteInputs] = useState({ ...topRouteFilters });

  // 3. Persistent Data States
  const [overviewData, setOverviewData] = useState(null);
  const [revenueData, setRevenueData] = useState(null);
  const [tripData, setTripData] = useState(null);
  const [ticketData, setTicketData] = useState(null);
  const [topRouteData, setTopRouteData] = useState(null);

  // 4. Independent Loading States
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [revenueLoading, setRevenueLoading] = useState(false);
  const [tripLoading, setTripLoading] = useState(false);
  const [ticketLoading, setTicketLoading] = useState(false);
  const [topRoutesLoading, setTopRoutesLoading] = useState(false);

  // 5. Independent Error States
  const [overviewError, setOverviewError] = useState(null);
  const [revenueError, setRevenueError] = useState(null);
  const [tripError, setTripError] = useState(null);
  const [ticketError, setTicketError] = useState(null);
  const [topRouteError, setTopRouteError] = useState(null);

  // --- FETCH FUNCTIONS ---

  const fetchOverview = async () => {
    setOverviewLoading(true);
    setOverviewError(null);
    try {
      const response = await reportApi.getDashboard();
      setOverviewData(response);
    } catch (err) {

      setOverviewError("Tải thông tin tổng quan thất bại.");
      toast.error("Tải thông tin tổng quan thất bại.");
    } finally {
      setOverviewLoading(false);
    }
  };

  const fetchRevenue = async (filtersToUse = revenueFilters) => {
    if (new Date(filtersToUse.dateFrom) > new Date(filtersToUse.dateTo)) {
      toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
      return;
    }
    setRevenueLoading(true);
    setRevenueError(null);
    try {
      const response = await reportApi.getRevenueReport(filtersToUse);
      setRevenueData(response);
    } catch (err) {

      const errMsg = err.response?.data?.message || "Tải báo cáo doanh thu thất bại.";
      setRevenueError(errMsg);
      toast.error(errMsg);
    } finally {
      setRevenueLoading(false);
    }
  };

  const fetchTrips = async (filtersToUse = tripFilters) => {
    if (new Date(filtersToUse.dateFrom) > new Date(filtersToUse.dateTo)) {
      toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
      return;
    }
    setTripLoading(true);
    setTripError(null);
    try {
      const response = await reportApi.getTripReport(filtersToUse);
      setTripData(response);
    } catch (err) {

      const errMsg = err.response?.data?.message || "Tải báo cáo chuyến đi thất bại.";
      setTripError(errMsg);
      toast.error(errMsg);
    } finally {
      setTripLoading(false);
    }
  };

  const fetchTickets = async (filtersToUse = ticketFilters) => {
    if (new Date(filtersToUse.dateFrom) > new Date(filtersToUse.dateTo)) {
      toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
      return;
    }
    setTicketLoading(true);
    setTicketError(null);
    try {
      const response = await reportApi.getTicketReport(filtersToUse);
      setTicketData(response);
    } catch (err) {

      const errMsg = err.response?.data?.message || "Tải báo cáo vé xe thất bại.";
      setTicketError(errMsg);
      toast.error(errMsg);
    } finally {
      setTicketLoading(false);
    }
  };

  const fetchTopRoutes = async (filtersToUse = topRouteFilters) => {
    if (new Date(filtersToUse.dateFrom) > new Date(filtersToUse.dateTo)) {
      toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
      return;
    }
    setTopRoutesLoading(true);
    setTopRouteError(null);
    try {
      const response = await reportApi.getTopRoutes(filtersToUse);
      setTopRouteData(response);
    } catch (err) {

      const errMsg = err.response?.data?.message || "Tải báo cáo tuyến đường hàng đầu thất bại.";
      setTopRouteError(errMsg);
      toast.error(errMsg);
    } finally {
      setTopRoutesLoading(false);
    }
  };

  // 6. Lazy Loading Trigger on Mount and Tab Switch
  useEffect(() => {
    if (activeTab === 'overview' && !overviewData) {
      fetchOverview();
    } else if (activeTab === 'revenue' && !revenueData) {
      fetchRevenue();
    } else if (activeTab === 'trips' && !tripData) {
      fetchTrips();
    } else if (activeTab === 'tickets' && !ticketData) {
      fetchTickets();
    } else if (activeTab === 'top-routes' && !topRouteData) {
      fetchTopRoutes();
    }
  }, [activeTab]);

  // Date shortcuts / preset handler
  const handlePreset = (presetName, tab) => {
    const today = new Date();
    let dateFromStr = getTodayStr();
    let dateToStr = getTodayStr();

    if (presetName === 'this-month') {
      dateFromStr = getFirstDayOfMonthStr();
      dateToStr = getLastDayOfMonthStr();
    } else if (presetName === 'last-7-days') {
      const last7 = new Date();
      last7.setDate(today.getDate() - 7);
      dateFromStr = last7.toISOString().split('T')[0];
      dateToStr = getTodayStr();
    }

    if (tab === 'revenue') {
      const newFilters = { ...revenueFilters, dateFrom: dateFromStr, dateTo: dateToStr };
      setRevenueInputs({ ...revenueInputs, dateFrom: dateFromStr, dateTo: dateToStr });
      setRevenueFilters(newFilters);
      fetchRevenue(newFilters);
    } else if (tab === 'trips') {
      const newFilters = { ...tripFilters, dateFrom: dateFromStr, dateTo: dateToStr };
      setTripInputs({ ...tripInputs, dateFrom: dateFromStr, dateTo: dateToStr });
      setTripFilters(newFilters);
      fetchTrips(newFilters);
    } else if (tab === 'tickets') {
      const newFilters = { ...ticketFilters, dateFrom: dateFromStr, dateTo: dateToStr };
      setTicketInputs({ ...ticketInputs, dateFrom: dateFromStr, dateTo: dateToStr });
      setTicketFilters(newFilters);
      fetchTickets(newFilters);
    } else if (tab === 'top-routes') {
      const newFilters = { ...topRouteFilters, dateFrom: dateFromStr, dateTo: dateToStr };
      setTopRouteInputs({ ...topRouteInputs, dateFrom: dateFromStr, dateTo: dateToStr });
      setTopRouteFilters(newFilters);
      fetchTopRoutes(newFilters);
    }
  };

  // Badge stylings standardized to match Trip Management
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'SCHEDULED': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'BOARDING': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'RUNNING': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'COMPLETED': return 'bg-gray-50 text-gray-700 border-gray-200';
      case 'CANCELLED': return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'SCHEDULED': return 'Đã lên lịch';
      case 'BOARDING': return 'Đang đón khách';
      case 'RUNNING': return 'Đang chạy';
      case 'COMPLETED': return 'Hoàn thành';
      case 'CANCELLED': return 'Đã hủy';
      default: return status;
    }
  };

  return (
    <div className="space-y-6 max-w-full pb-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-primary" />
            <span>Thống kê & Báo cáo</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Theo dõi doanh thu, hiệu suất vận hành chuyến xe và doanh số bán vé trong hệ thống.
          </p>
        </div>
        <button 
          onClick={() => {
            if (activeTab === 'overview') fetchOverview();
            else if (activeTab === 'revenue') fetchRevenue();
            else if (activeTab === 'trips') fetchTrips();
            else if (activeTab === 'tickets') fetchTickets();
            else if (activeTab === 'top-routes') fetchTopRoutes();
          }}
          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-all shadow-sm self-start md:self-auto cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Làm mới dữ liệu</span>
        </button>
      </div>

      {/* Tabs list (Premium styling) */}
      <div className="flex overflow-x-auto border-b border-gray-200 gap-1 scrollbar-hide py-1">
        {[
          { id: 'overview', name: 'Tổng quan' },
          { id: 'revenue', name: 'Doanh thu' },
          { id: 'trips', name: 'Vận hành chuyến' },
          { id: 'tickets', name: 'Vé & Check-in' },
          { id: 'top-routes', name: 'Tuyến hàng đầu' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap px-6 py-3 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'border-primary text-primary font-extrabold bg-primary-light/30 rounded-t-lg'
                : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* TAB CONTENTS */}
      <div className="relative">

        {/* ====================================================
            TAB 1: TỔNG QUAN (DASHBOARD OVERVIEW)
            ==================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {overviewLoading ? (
              // Skeleton cards loading
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3 animate-pulse">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg bg-gray-200"></div>
                      <div className="w-20 h-4 bg-gray-200 rounded"></div>
                    </div>
                    <div className="w-28 h-7 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : overviewError ? (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-rose-700 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{overviewError}</span>
              </div>
            ) : overviewData ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {/* Revenue Today */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Doanh thu hôm nay</span>
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <DollarSign className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 tracking-tight">
                      {formatCurrency(overviewData.totalRevenueToday)}
                    </h3>
                  </div>

                  {/* Revenue This Month */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Doanh thu tháng này</span>
                      <div className="w-8 h-8 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                        <DollarSign className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 tracking-tight">
                      {formatCurrency(overviewData.totalRevenueThisMonth)}
                    </h3>
                  </div>

                  {/* Bookings Today */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Đặt vé hôm nay</span>
                      <div className="w-8 h-8 rounded-lg bg-secondary-light text-secondary flex items-center justify-center">
                        <Ticket className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                      {overviewData.totalBookingsToday} <span className="text-xs text-gray-400 font-medium">booking</span>
                    </h3>
                  </div>

                  {/* Tickets Sold Today */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Vé bán hôm nay</span>
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                        <Ticket className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                      {overviewData.totalTicketsSoldToday} <span className="text-xs text-gray-400 font-medium">vé</span>
                    </h3>
                  </div>

                  {/* Trips Today */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Chuyến hôm nay</span>
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Bus className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                      {overviewData.totalTripsToday} <span className="text-xs text-gray-400 font-medium">chuyến</span>
                    </h3>
                  </div>

                  {/* Completed Trips Today */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Chuyến hoàn thành</span>
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                      {overviewData.totalCompletedTripsToday} <span className="text-xs text-gray-400 font-medium">chuyến</span>
                    </h3>
                  </div>

                  {/* Checked in Today */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Checked-in hôm nay</span>
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                      {overviewData.totalCheckedInToday} <span className="text-xs text-gray-400 font-medium">vé</span>
                    </h3>
                  </div>

                  {/* Pending Payments */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Chờ thanh toán</span>
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                        <RefreshCw className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                      {overviewData.totalPendingPayments} <span className="text-xs text-gray-400 font-medium">booking</span>
                    </h3>
                  </div>

                  {/* Active Trips */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Chuyến đang chạy</span>
                      <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                        <Bus className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                      {overviewData.totalActiveTrips} <span className="text-xs text-gray-400 font-medium">chuyến</span>
                    </h3>
                  </div>

                  {/* Occupancy Rate Today */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Lấp đầy hôm nay</span>
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                        <Users className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 tracking-tight">
                      {formatPercent(overviewData.occupancyRateToday)}
                    </h3>
                  </div>
                </div>

                {/* Secondary Welcome / Operations Card */}
                <div className="bg-gradient-to-r from-primary-light/40 to-secondary-light/40 border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
                  <div className="space-y-1 text-center sm:text-left">
                    <h4 className="text-base font-bold text-gray-800">Hoạt động vận hành Quyền Chuyên ổn định</h4>
                    <p className="text-sm text-gray-500">Tất cả các tuyến và đầu xe đều trong tầm kiểm soát. Kiểm tra các báo cáo chi tiết ở các tab bên trên.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Hệ thống bình thường</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500 font-medium shadow-sm">
                <ListTodo className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <span>Chưa có dữ liệu thống kê tổng quan</span>
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 2: DOANH THU (REVENUE REPORT)
            ==================================================== */}
        {activeTab === 'revenue' && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter Section */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-primary" />
                  <span>Bộ lọc báo cáo doanh thu</span>
                </h4>
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => handlePreset('today', 'revenue')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Hôm nay
                  </button>
                  <button 
                    onClick={() => handlePreset('last-7-days', 'revenue')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    7 ngày qua
                  </button>
                  <button 
                    onClick={() => handlePreset('this-month', 'revenue')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Tháng này
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Từ ngày</label>
                  <input 
                    type="date" 
                    value={revenueInputs.dateFrom}
                    onChange={(e) => setRevenueInputs({ ...revenueInputs, dateFrom: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Đến ngày</label>
                  <input 
                    type="date" 
                    value={revenueInputs.dateTo}
                    onChange={(e) => setRevenueInputs({ ...revenueInputs, dateTo: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Gom nhóm theo</label>
                  <select 
                    value={revenueInputs.groupBy}
                    onChange={(e) => setRevenueInputs({ ...revenueInputs, groupBy: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-primary"
                  >
                    <option value="DAILY">Hằng ngày (DAILY)</option>
                    <option value="MONTHLY">Hằng tháng (MONTHLY)</option>
                    <option value="ROUTE">Tuyến đường (ROUTE)</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (new Date(revenueInputs.dateFrom) > new Date(revenueInputs.dateTo)) {
                    toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
                    return;
                  }
                  setRevenueFilters({ ...revenueInputs });
                  fetchRevenue(revenueInputs);
                }}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-xl text-sm transition-all shadow-sm cursor-pointer"
              >
                Áp dụng bộ lọc
              </button>
            </div>

            {/* Content area */}
            {revenueLoading ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-20 shadow-sm flex flex-col items-center justify-center space-y-4">
                <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                <span className="text-sm text-gray-400 font-semibold">Đang tính toán doanh thu...</span>
              </div>
            ) : revenueError ? (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-rose-700 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{revenueError}</span>
              </div>
            ) : revenueData ? (
              <div className="space-y-6">
                {/* Stats Summary cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Tổng doanh thu kỳ báo cáo</span>
                      <h3 className="text-2xl font-black text-primary tracking-tight">
                        {formatCurrency(revenueData.totalRevenue)}
                      </h3>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <DollarSign className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Số giao dịch thanh toán thành công</span>
                      <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                        {revenueData.totalPayments} <span className="text-xs text-gray-400 font-medium">thanh toán</span>
                      </h3>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Chart Visualization */}
                <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4 min-w-0 overflow-hidden">
                  <h4 className="font-extrabold text-gray-800 text-sm border-b border-gray-100 pb-3">Biểu đồ doanh thu</h4>
                  {Array.isArray(revenueData.items) && revenueData.items.length > 0 ? (
                    <div className="w-full h-[320px] min-h-[320px] min-w-0 overflow-hidden pr-2">
                      <ResponsiveContainer width="99%" height="100%">
                        {revenueFilters.groupBy === 'ROUTE' ? (
                          <BarChart data={revenueData.items}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="label" fontSize={11} tickLine={false} />
                            <YAxis fontSize={11} tickLine={false} />
                            <Tooltip formatter={(value) => [formatCurrency(value), "Doanh thu"]} />
                            <Legend />
                            <Bar dataKey="revenue" name="Doanh thu (VND)" fill="#00468B" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        ) : (
                          <LineChart data={revenueData.items}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="label" fontSize={11} tickLine={false} />
                            <YAxis fontSize={11} tickLine={false} />
                            <Tooltip formatter={(value) => [formatCurrency(value), "Doanh thu"]} />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" name="Doanh thu (VND)" stroke="#FF6B00" strokeWidth={3} activeDot={{ r: 8 }} />
                          </LineChart>
                        )}
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="p-10 text-center text-gray-400 text-sm font-medium">
                      Không đủ dữ liệu tạo biểu đồ doanh thu
                    </div>
                  )}
                </div>

                {/* Table Data */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h4 className="font-extrabold text-gray-800 text-sm">Chi tiết bảng số liệu</h4>
                  </div>
                  <div className="overflow-x-auto w-full relative">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Phân loại / Thời gian</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Doanh thu</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10 text-right">Số lượng giao dịch</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {Array.isArray(revenueData.items) && revenueData.items.length > 0 ? (
                          revenueData.items.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50">
                              <td className="px-6 py-4 font-semibold text-gray-900">{item.label}</td>
                              <td className="px-6 py-4 font-black text-emerald-600">{formatCurrency(item.revenue)}</td>
                              <td className="px-6 py-4 font-bold text-gray-500 text-right">{item.paymentCount}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="3" className="px-6 py-10 text-center text-gray-400 font-medium">
                              Chưa có dữ liệu báo cáo doanh thu
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500 font-medium shadow-sm">
                <FileText className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <span>Vui lòng chọn khoảng thời gian và nhấn Áp dụng bộ lọc</span>
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 3: VẬN HÀNH CHUYẾN XE (TRIP OPERATION)
            ==================================================== */}
        {activeTab === 'trips' && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter Section */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-primary" />
                  <span>Bộ lọc báo cáo vận hành chuyến</span>
                </h4>
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => handlePreset('today', 'trips')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Hôm nay
                  </button>
                  <button 
                    onClick={() => handlePreset('last-7-days', 'trips')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    7 ngày qua
                  </button>
                  <button 
                    onClick={() => handlePreset('this-month', 'trips')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Tháng này
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Từ ngày</label>
                  <input 
                    type="date" 
                    value={tripInputs.dateFrom}
                    onChange={(e) => setTripInputs({ ...tripInputs, dateFrom: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Đến ngày</label>
                  <input 
                    type="date" 
                    value={tripInputs.dateTo}
                    onChange={(e) => setTripInputs({ ...tripInputs, dateTo: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Trạng thái chuyến</label>
                  <select 
                    value={tripInputs.status}
                    onChange={(e) => setTripInputs({ ...tripInputs, status: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-primary"
                  >
                    <option value="">Tất cả trạng thái</option>
                    <option value="SCHEDULED">Đã lên lịch (SCHEDULED)</option>
                    <option value="BOARDING">Đang đón khách (BOARDING)</option>
                    <option value="RUNNING">Đang chạy (RUNNING)</option>
                    <option value="COMPLETED">Hoàn thành (COMPLETED)</option>
                    <option value="CANCELLED">Đã hủy (CANCELLED)</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (new Date(tripInputs.dateFrom) > new Date(tripInputs.dateTo)) {
                    toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
                    return;
                  }
                  setTripFilters({ ...tripInputs });
                  fetchTrips(tripInputs);
                }}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-xl text-sm transition-all shadow-sm cursor-pointer"
              >
                Áp dụng bộ lọc
              </button>
            </div>

            {/* Content area */}
            {tripLoading ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-20 shadow-sm flex flex-col items-center justify-center space-y-4">
                <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                <span className="text-sm text-gray-400 font-semibold">Đang phân tích vận hành chuyến...</span>
              </div>
            ) : tripError ? (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-rose-700 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{tripError}</span>
              </div>
            ) : tripData ? (
              <div className="space-y-6">
                {/* summary cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm text-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Tổng chuyến</span>
                    <h4 className="text-xl font-black text-gray-900">{tripData.totalTrips}</h4>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm text-center border-l-4 border-l-blue-500">
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1">Đã lên lịch</span>
                    <h4 className="text-xl font-black text-blue-700">{tripData.scheduledTrips}</h4>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm text-center border-l-4 border-l-amber-500">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">Đón khách</span>
                    <h4 className="text-xl font-black text-amber-700">{tripData.boardingTrips}</h4>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm text-center border-l-4 border-l-emerald-500">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">Đang chạy</span>
                    <h4 className="text-xl font-black text-emerald-700">{tripData.runningTrips}</h4>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm text-center border-l-4 border-l-gray-400">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Hoàn thành</span>
                    <h4 className="text-xl font-black text-gray-700">{tripData.completedTrips}</h4>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm text-center border-l-4 border-l-rose-500">
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest block mb-1">Đã hủy</span>
                    <h4 className="text-xl font-black text-rose-700">{tripData.cancelledTrips}</h4>
                  </div>
                </div>

                {/* Table Data */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h4 className="font-extrabold text-gray-800 text-sm">Danh sách chi tiết kỳ báo cáo</h4>
                  </div>
                  <div className="overflow-x-auto w-full relative">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Mã chuyến</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Tuyến đường</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Departure Time</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Trạng thái</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10 text-center">Ghế (Đặt/Tổng)</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10 text-center">Checked-in</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10 text-right">Lấp đầy</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {Array.isArray(tripData.items) && tripData.items.length > 0 ? (
                          tripData.items.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50">
                              <td className="px-6 py-4 font-black text-gray-900">{item.tripCode}</td>
                              <td className="px-6 py-4 font-semibold text-gray-700">{item.routeName}</td>
                              <td className="px-6 py-4 text-gray-500 font-medium">{formatDateTime(item.departureTime)}</td>
                              <td className="px-6 py-4">
                                <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded border uppercase tracking-wider ${getStatusBadgeClass(item.status)}`}>
                                  {getStatusLabel(item.status)}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-bold text-center text-gray-800">
                                {item.bookedSeats} / {item.totalSeats}
                              </td>
                              <td className="px-6 py-4 font-bold text-center text-gray-500">
                                {item.checkedInCount}
                              </td>
                              <td className="px-6 py-4 font-black text-primary text-right">
                                {formatPercent(item.occupancyRate)}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="7" className="px-6 py-10 text-center text-gray-400 font-medium">
                              Chưa có dữ liệu báo cáo vận hành chuyến xe
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500 font-medium shadow-sm">
                <FileText className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <span>Vui lòng chọn khoảng thời gian và nhấn Áp dụng bộ lọc</span>
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 4: VÉ & CHECK-IN (TICKET / CHECK-IN REPORT)
            ==================================================== */}
        {activeTab === 'tickets' && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter Section */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-primary" />
                  <span>Bộ lọc báo cáo vé xe & soát vé</span>
                </h4>
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => handlePreset('today', 'tickets')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Hôm nay
                  </button>
                  <button 
                    onClick={() => handlePreset('last-7-days', 'tickets')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    7 ngày qua
                  </button>
                  <button 
                    onClick={() => handlePreset('this-month', 'tickets')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Tháng này
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Từ ngày</label>
                  <input 
                    type="date" 
                    value={ticketInputs.dateFrom}
                    onChange={(e) => setTicketInputs({ ...ticketInputs, dateFrom: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Đến ngày</label>
                  <input 
                    type="date" 
                    value={ticketInputs.dateTo}
                    onChange={(e) => setTicketInputs({ ...ticketInputs, dateTo: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <button 
                onClick={() => {
                  if (new Date(ticketInputs.dateFrom) > new Date(ticketInputs.dateTo)) {
                    toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
                    return;
                  }
                  setTicketFilters({ ...ticketInputs });
                  fetchTickets(ticketInputs);
                }}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-xl text-sm transition-all shadow-sm cursor-pointer"
              >
                Áp dụng bộ lọc
              </button>
            </div>

            {/* Content area */}
            {ticketLoading ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-20 shadow-sm flex flex-col items-center justify-center space-y-4">
                <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                <span className="text-sm text-gray-400 font-semibold">Đang phân tích vé & check-in...</span>
              </div>
            ) : ticketError ? (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-rose-700 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{ticketError}</span>
              </div>
            ) : ticketData ? (
              <div className="space-y-6">
                {/* Ticket cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Total Tickets */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Tổng lượng vé phát sinh</span>
                      <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                        {ticketData.totalTickets} <span className="text-xs text-gray-400 font-medium">vé</span>
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center border border-gray-200">
                      <Ticket className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Issued Tickets */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow border-l-4 border-l-blue-500">
                    <div>
                      <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">Vé mới phát hành</span>
                      <h3 className="text-2xl font-black text-blue-700 tracking-tight">
                        {ticketData.issuedTickets} <span className="text-xs text-gray-400 font-medium">vé</span>
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200">
                      <Ticket className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Checked In Tickets */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow border-l-4 border-l-emerald-500">
                    <div>
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">Vé đã check-in</span>
                      <h3 className="text-2xl font-black text-emerald-700 tracking-tight">
                        {ticketData.checkedInTickets} <span className="text-xs text-gray-400 font-medium">vé</span>
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Cancelled Tickets */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow border-l-4 border-l-rose-500">
                    <div>
                      <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-1">Vé đã bị hủy</span>
                      <h3 className="text-2xl font-black text-rose-700 tracking-tight">
                        {ticketData.cancelledTickets} <span className="text-xs text-gray-400 font-medium">vé</span>
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Progress bar visual and Rate card */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-100 pb-4">
                    <h4 className="font-extrabold text-gray-800 text-sm">Hiệu suất soát vé lên xe (Check-in)</h4>
                    <span className="text-2xl font-black text-primary">{formatPercent(ticketData.checkInRate)}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="w-full bg-gray-150 rounded-full h-4 overflow-hidden relative border border-gray-200">
                      <div 
                        className="bg-gradient-to-r from-primary to-emerald-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(ticketData.checkInRate, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 font-medium">
                      <span>0% Khởi đầu</span>
                      <span>Mục tiêu: 100% Khách đã lên xe</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs text-gray-500 leading-relaxed">
                    <strong>* Công thức tính Tỷ lệ soát vé:</strong> Số vé đã soát (Checked-in) chia cho tổng số vé hợp lệ đang hoạt động (Đã phát hành + Đã soát). Các vé đã bị hủy (Cancelled) hoàn toàn không được tính vào mẫu số để đảm bảo tính phản ánh chính xác hiệu suất vận hành khách đi thực tế.
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500 font-medium shadow-sm">
                <FileText className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <span>Vui lòng chọn khoảng thời gian và nhấn Áp dụng bộ lọc</span>
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 5: TUYẾN ĐƯỜNG HÀNG ĐẦU (TOP ROUTES REPORT)
            ==================================================== */}
        {activeTab === 'top-routes' && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter Section */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-primary" />
                  <span>Bộ lọc báo cáo tuyến đường hàng đầu</span>
                </h4>
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => handlePreset('today', 'top-routes')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Hôm nay
                  </button>
                  <button 
                    onClick={() => handlePreset('last-7-days', 'top-routes')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    7 ngày qua
                  </button>
                  <button 
                    onClick={() => handlePreset('this-month', 'top-routes')}
                    className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary-light cursor-pointer border border-transparent"
                  >
                    Tháng này
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Từ ngày</label>
                  <input 
                    type="date" 
                    value={topRouteInputs.dateFrom}
                    onChange={(e) => setTopRouteInputs({ ...topRouteInputs, dateFrom: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Đến ngày</label>
                  <input 
                    type="date" 
                    value={topRouteInputs.dateTo}
                    onChange={(e) => setTopRouteInputs({ ...topRouteInputs, dateTo: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Giới hạn số lượng (1 - 20)</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="20"
                    value={topRouteInputs.limit}
                    onChange={(e) => {
                      let val = parseInt(e.target.value, 10);
                      if (isNaN(val)) val = '';
                      setTopRouteInputs({ ...topRouteInputs, limit: val });
                    }}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <button 
                onClick={() => {
                  if (new Date(topRouteInputs.dateFrom) > new Date(topRouteInputs.dateTo)) {
                    toast.error("Ngày bắt đầu không được lớn hơn ngày kết thúc");
                    return;
                  }
                  // Validate limit min max fallback
                  let finalLimit = parseInt(topRouteInputs.limit, 10);
                  if (isNaN(finalLimit) || finalLimit <= 0) {
                    finalLimit = 5;
                  } else if (finalLimit > 20) {
                    finalLimit = 20;
                  }
                  const finalFilters = { ...topRouteInputs, limit: finalLimit };
                  setTopRouteInputs(finalFilters);
                  setTopRouteFilters(finalFilters);
                  fetchTopRoutes(finalFilters);
                }}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-xl text-sm transition-all shadow-sm cursor-pointer"
              >
                Áp dụng bộ lọc
              </button>
            </div>

            {/* Content area */}
            {topRoutesLoading ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-20 shadow-sm flex flex-col items-center justify-center space-y-4">
                <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                <span className="text-sm text-gray-400 font-semibold">Đang tổng hợp tuyến đường bán chạy...</span>
              </div>
            ) : topRouteError ? (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-rose-700 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{topRouteError}</span>
              </div>
            ) : topRouteData ? (
              <div className="space-y-6">
                {/* Visual Chart representation */}
                <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4 min-w-0 overflow-hidden">
                  <h4 className="font-extrabold text-gray-800 text-sm border-b border-gray-100 pb-3">
                    Biểu đồ doanh số bán vé tuyến đường
                  </h4>
                  {Array.isArray(topRouteData.items) && topRouteData.items.length > 0 ? (
                    <div className="w-full h-[320px] min-h-[320px] min-w-0 overflow-hidden pr-2">
                      <ResponsiveContainer width="99%" height="100%">
                        <BarChart data={topRouteData.items}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="routeName" fontSize={11} tickLine={false} />
                          <YAxis fontSize={11} tickLine={false} />
                          <Tooltip formatter={(value, name) => {
                            if (name === 'ticketsSold') return [value + ' vé', 'Lượng vé bán'];
                            if (name === 'revenue') return [formatCurrency(value), 'Doanh thu'];
                            return [value, name];
                          }} />
                          <Legend />
                          <Bar dataKey="ticketsSold" name="Số vé bán ra" fill="#FF6B00" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="revenue" name="Doanh thu (VND)" fill="#00468B" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="p-10 text-center text-gray-400 text-sm font-medium">
                      Không đủ dữ liệu tạo biểu đồ tuyến đường hàng đầu
                    </div>
                  )}
                </div>

                {/* Table Data */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h4 className="font-extrabold text-gray-800 text-sm">Bảng thống kê xếp hạng</h4>
                  </div>
                  <div className="overflow-x-auto w-full relative">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Tên tuyến đường</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10 text-center">Số vé bán ra</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10">Tổng doanh thu</th>
                          <th className="px-6 py-3.5 font-bold text-gray-500 text-xs uppercase tracking-wider sticky top-0 bg-gray-50 z-10 text-right">Tỷ lệ lấp đầy bình quân</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {Array.isArray(topRouteData.items) && topRouteData.items.length > 0 ? (
                          topRouteData.items.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50">
                              <td className="px-6 py-4 font-bold text-gray-900 flex items-center gap-2">
                                <span className={`h-6 w-6 text-xs font-black text-white bg-primary rounded-full flex items-center justify-center`}>
                                  {idx + 1}
                                </span>
                                <span>{item.routeName}</span>
                              </td>
                              <td className="px-6 py-4 font-extrabold text-center text-gray-800">{item.ticketsSold} vé</td>
                              <td className="px-6 py-4 font-black text-emerald-600">{formatCurrency(item.revenue)}</td>
                              <td className="px-6 py-4 font-bold text-primary text-right">{formatPercent(item.occupancyRate)}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" className="px-6 py-10 text-center text-gray-400 font-medium">
                              Chưa có dữ liệu báo cáo tuyến đường hàng đầu
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500 font-medium shadow-sm">
                <FileText className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <span>Vui lòng chọn khoảng thời gian và nhấn Áp dụng bộ lọc</span>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default ReportDashboardPage;
