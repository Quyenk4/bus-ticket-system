import React, { useState, useEffect } from 'react';
import { 
  CalendarDays, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import tripApi from '../../../api/tripApi';
import routeApi from '../../../api/routeApi';
import busApi from '../../../api/busApi';
import driverApi from '../../../api/driverApi';
import TripTable from './components/TripTable';
import TripFormModal from './components/TripFormModal';
import { useAuth } from '../../../context/AuthContext';

const TripManagementPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // State for trips data
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Selector data for filters
  const [routes, setRoutes] = useState([]);
  const [buses, setBuses] = useState([]);
  const [drivers, setDrivers] = useState([]);

  // Search & Filter State
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState({
    keyword: '',
    routeId: 'all',
    busId: 'all',
    driverId: 'all',
    status: 'all',
    active: 'all',
    departureDateFrom: '',
    departureDateTo: ''
  });

  // Stats State
  const [allTripsForStats, setAllTripsForStats] = useState([]);

  // Pagination State
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Fetch filter dropdowns
  const fetchFilterSelectors = async () => {
    try {
      const [rRes, bRes, dRes] = await Promise.all([
        routeApi.getAllRoutes({ size: 1000 }),
        busApi.getAllBuses({ size: 1000 }),
        driverApi.getAllDrivers({ size: 1000 })
      ]);
      setRoutes(rRes?.content || rRes || []);
      setBuses(bRes?.content || bRes || []);
      setDrivers(dRes?.content || dRes || []);
    } catch (e) {

    }
  };

  // Fetch all trips for system-wide stats
  const fetchStatsData = async () => {
    try {
      const response = await tripApi.getAllTrips({ page: 0, size: 1000 });
      const pageData = response || {};
      const content = Array.isArray(pageData.content) 
        ? pageData.content 
        : Array.isArray(pageData) 
          ? pageData 
          : [];
      setAllTripsForStats(content);
    } catch (err) {

    }
  };

  // Fetch trips with pagination & filter parameters
  const fetchTrips = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.limit,
        keyword: filters.keyword || undefined,
        routeId: filters.routeId === 'all' ? undefined : filters.routeId,
        busId: filters.busId === 'all' ? undefined : filters.busId,
        driverId: filters.driverId === 'all' ? undefined : filters.driverId,
        status: filters.status === 'all' ? undefined : filters.status,
        active: filters.active === 'all' ? undefined : filters.active === 'active',
      };

      if (filters.departureDateFrom) {
        params.dateFrom = `${filters.departureDateFrom}T00:00:00`;
      }
      if (filters.departureDateTo) {
        params.dateTo = `${filters.departureDateTo}T23:59:59`;
      }

      const response = await tripApi.getAllTrips(params);

      const pageData = response || {};
      const content = Array.isArray(pageData.content) 
        ? pageData.content 
        : Array.isArray(pageData) 
          ? pageData 
          : [];

      const totalElements = pageData.totalElements !== undefined ? pageData.totalElements : content.length;
      const totalPages = pageData.totalPages !== undefined ? pageData.totalPages : 1;

      if (content.length === 0 && totalElements > 0 && pagination.page > 1) {
        setPagination(prev => ({ ...prev, page: 1 }));
        return;
      }

      setTrips(content);
      setError(null);
      setPagination(prev => ({
        ...prev,
        totalPages: totalPages,
        totalItems: totalElements
      }));
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải danh sách chuyến xe thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilterSelectors();
    fetchStatsData();
  }, []);

  useEffect(() => {
    fetchTrips();
  }, [pagination.page, filters]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters(prev => ({ ...prev, keyword: searchInput }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  const handleOpenAddModal = () => {
    setSelectedTrip(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (trip) => {
    if (!isAdmin) return;
    if (trip.status !== 'SCHEDULED') return;
    setSelectedTrip(trip);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTrip(null);
  };

  const handleModalSubmit = async (payload) => {
    try {
      if (selectedTrip) {
        await tripApi.updateTrip(selectedTrip.id, payload);
      } else {
        await tripApi.createTrip(payload);
      }
      handleCloseModal();
      fetchTrips();
      fetchStatsData();
    } catch (err) {

      const msg = err.response?.data?.message || err.message || 'Tạo chuyến xe thất bại';
      alert(`Thao tác thất bại: ${msg}`);
    }
  };

  // Toggle status
  const handleToggleStatus = async (trip) => {
    if (!isAdmin) return;
    const actionText = trip.active ? 'tạm ngưng' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} chuyến xe này không?`)) {
      return;
    }
    try {
      const nextActive = !trip.active;
      await tripApi.updateTripActive(trip.id, nextActive);
      fetchTrips();
      fetchStatsData();
    } catch (err) {

      const msg = err.response?.data?.message || err.message || 'Đổi trạng thái chuyến xe thất bại';
      alert(msg);
    }
  };

  // Filter change helper
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  // Stats calculation
  const totalTrips = allTripsForStats.length;
  const activeTrips = allTripsForStats.filter(t => t.active).length;
  const runningTrips = allTripsForStats.filter(t => t.status === 'RUNNING').length;

  return (
    <div className="space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <CalendarDays className="w-7 h-7 text-primary" />
            <span>Quản Lý Chuyến Xe</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Xem, thêm mới, phân công xe, tài xế và theo dõi hành trình.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          disabled={!isAdmin}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold shadow-md transition-all duration-200 ${
            isAdmin
              ? 'bg-primary hover:bg-primary-dark text-white hover:shadow-lg'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
          }`}
          title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Thêm chuyến xe mới"}
        >
          <Plus className="w-5 h-5" />
          <span>Thêm Chuyến Mới</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary">
            <CalendarDays className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Tổng số chuyến xe
            </span>
            <span className="text-2xl font-extrabold text-gray-800">{totalTrips}</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Đang hoạt động (Active)
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">
              {activeTrips} / {totalTrips}
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Đang chạy (Running)
            </span>
            <span className="text-2xl font-extrabold text-purple-700">{runningTrips}</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
        {/* Top Row: Search and some dropdowns */}
        <div className="flex flex-col xl:flex-row gap-4 items-center justify-between">
          <form onSubmit={handleSearchSubmit} className="relative w-full xl:w-80">
            <input
              type="text"
              placeholder="Tìm theo mã chuyến..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <button type="submit" className="absolute left-3 top-2.5 text-gray-400 hover:text-primary">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto justify-start xl:justify-end">
            <div className="flex items-center gap-1.5 text-gray-500 text-sm">
              <Filter className="w-4 h-4" />
              <span>Bộ lọc:</span>
            </div>

            <select
              value={filters.active}
              onChange={(e) => handleFilterChange('active', e.target.value)}
              className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[150px]"
            >
              <option value="all">Tất cả Trạng thái (HĐ)</option>
              <option value="active">Đang hoạt động</option>
              <option value="inactive">Tạm ngưng</option>
            </select>

            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[150px]"
            >
              <option value="all">Tất cả Tiến trình</option>
              <option value="SCHEDULED">Đã lên lịch</option>
              <option value="BOARDING">Đang đón khách</option>
              <option value="RUNNING">Đang chạy</option>
              <option value="COMPLETED">Hoàn thành</option>
              <option value="CANCELLED">Đã hủy</option>
            </select>
            
            <div className="flex items-center gap-2">
              <input 
                type="date"
                value={filters.departureDateFrom}
                onChange={(e) => handleFilterChange('departureDateFrom', e.target.value)}
                className="border border-gray-300 rounded-lg text-sm px-3 py-2 focus:ring-primary/20 focus:border-primary"
                title="Từ ngày"
              />
              <span className="text-gray-400">-</span>
              <input 
                type="date"
                value={filters.departureDateTo}
                onChange={(e) => handleFilterChange('departureDateTo', e.target.value)}
                className="border border-gray-300 rounded-lg text-sm px-3 py-2 focus:ring-primary/20 focus:border-primary"
                title="Đến ngày"
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: Advanced dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={filters.routeId}
            onChange={(e) => handleFilterChange('routeId', e.target.value)}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[200px]"
          >
            <option value="all">Tất cả Tuyến</option>
            {routes.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>

          <select
            value={filters.busId}
            onChange={(e) => handleFilterChange('busId', e.target.value)}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[200px]"
          >
            <option value="all">Tất cả Xe</option>
            {buses.map(b => (
              <option key={b.id} value={b.id}>{b.licensePlate}</option>
            ))}
          </select>

          <select
            value={filters.driverId}
            onChange={(e) => handleFilterChange('driverId', e.target.value)}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[200px]"
          >
            <option value="all">Tất cả Tài xế</option>
            {drivers.map(d => (
              <option key={d.id} value={d.id}>{d.fullName}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table */}
      {error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center font-medium">
          {error}
          <button 
            onClick={fetchTrips}
            className="ml-4 underline hover:text-red-900"
          >
            Thử lại
          </button>
        </div>
      ) : (
        <TripTable
          trips={trips}
          onEdit={handleOpenEditModal}
          onToggleStatus={handleToggleStatus}
          loading={loading}
          totalElements={pagination.totalItems}
        />
      )}

      {/* Pagination controls */}
      {!loading && !error && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Hiển thị {trips.length} / {pagination.totalItems} chuyến xe
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="flex items-center gap-1">
              {[...Array(pagination.totalPages)].map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-9 h-9 rounded-lg font-semibold text-sm transition-all duration-200 ${
                      pagination.page === pageNum
                        ? 'bg-primary text-white shadow-sm'
                        : 'border border-gray-300 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Form Modal (Add / Edit) */}
      <TripFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleModalSubmit}
        trip={selectedTrip}
      />
    </div>
  );
};

export default TripManagementPage;
