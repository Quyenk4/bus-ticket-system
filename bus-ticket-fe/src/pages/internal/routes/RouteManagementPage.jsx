import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  GitFork, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  MapPin,
  TrendingDown
} from 'lucide-react';
import routeApi from '../../../api/routeApi';
import stationApi from '../../../api/stationApi';
import RouteTable from './components/RouteTable';
import RouteFormModal from './components/RouteFormModal';
import { useAuth } from '../../../context/AuthContext';

const RouteManagementPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // Core data states
  const [routes, setRoutes] = useState([]);
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeparture, setSelectedDeparture] = useState('');
  const [selectedArrival, setSelectedArrival] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'active', 'inactive'

  // Stats State
  const [allRoutesForStats, setAllRoutesForStats] = useState([]);

  // Pagination State
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState(null);

  // Fetch all active stations for the filters
  const fetchActiveStations = async () => {
    try {
      const response = await stationApi.getAllStations({ page: 0, size: 1000, active: true });
      if (response && Array.isArray(response.content)) {
        setStations(response.content);
      }
    } catch (err) {
      // silently handled
    }
  };

  // Fetch all routes for system-wide stats
  const fetchStatsData = async () => {
    try {
      const response = await routeApi.getAllRoutes({ page: 0, size: 1000 });
      if (response && Array.isArray(response.content)) {
        setAllRoutesForStats(response.content);
      }
    } catch (err) {
      // silently handled
    }
  };

  // Fetch routes with pagination & filter parameters
  const fetchRoutes = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page - 1, // Spring pagination is 0-based
        size: pagination.limit,
     keyword: searchQuery.trim() || undefined,
        departureStationId: selectedDeparture || undefined,
        arrivalStationId: selectedArrival || undefined,
        active: statusFilter === 'all' ? undefined : (statusFilter === 'active' ? true : false)
      };

      const response = await routeApi.getAllRoutes(params);

      if (response && Array.isArray(response.content)) {
        const content = response.content;
        const totalElements = response.totalElements !== undefined ? response.totalElements : 0;
        const totalPages = response.totalPages !== undefined ? response.totalPages : 1;

        // Auto-reset logic if current page becomes empty but totalElements > 0
        if (content.length === 0 && totalElements > 0 && pagination.page > 1) {
          setPagination(prev => ({ ...prev, page: 1 }));
          return;
        }

        setRoutes(content);
        setError(null);
        setPagination(prev => ({
          ...prev,
          totalPages: totalPages,
          totalItems: totalElements
        }));
      } else {
        setError('Lấy danh sách tuyến đường thất bại: Định dạng dữ liệu không hợp lệ');
      }
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra khi kết nối máy chủ');
    } finally {
      setLoading(false);
    }
  };

  // Initialize filters & stats
  useEffect(() => {
    fetchActiveStations();
    fetchStatsData();
  }, []);

  // Fetch routes when pagination or filters change
useEffect(() => {
  fetchRoutes();
}, [pagination.page, selectedDeparture, selectedArrival, statusFilter, searchQuery]);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchRoutes();
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  // Add / Edit Modal handlers
  const handleOpenAddModal = () => {
    setSelectedRoute(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (route) => {
    setSelectedRoute(route);
    setIsModalOpen(true);
  };

  const handleSaveRoute = async (data) => {
    if (selectedRoute) {
      await routeApi.updateRoute(selectedRoute.id, data);
    } else {
      await routeApi.createRoute(data);
    }
    // Refresh stats & current page content
    fetchStatsData();
    fetchRoutes();
  };

  // Toggle status with Confirmation Dialog
  const handleToggleStatus = async (route) => {
    const actionText = route.active ? 'vô hiệu hóa' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} tuyến đường này không?`)) {
      return;
    }

    try {
      await routeApi.updateRouteStatus(route.id, !route.active);
      // Reload stats & table
      fetchStatsData();
      fetchRoutes();
    } catch (err) {
      alert(err.message || 'Có lỗi xảy ra khi đổi trạng thái');
    }
  };

  // Calculations for Stats
  const totalRoutesCount = allRoutesForStats.length;
  const activeRoutesCount = allRoutesForStats.filter(r => r.active).length;
  const totalDist = allRoutesForStats.reduce((sum, r) => sum + (r.distanceKm || 0), 0);
  const avgDistance = totalRoutesCount > 0 ? (totalDist / totalRoutesCount).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <GitFork className="w-7 h-7 text-primary" />
            <span>Quản Lý Tuyến Đường</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Thiết lập, cập nhật lộ trình di chuyển giữa các bến xe và quản lý khoảng cách, thời gian vận hành.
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
          title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Thêm tuyến đường mới"}
        >
          <Plus className="w-5 h-5" />
          <span>Thêm Tuyến Đường Mới</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Routes */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary">
            <GitFork className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Tổng số tuyến đường
            </span>
            <span className="text-2xl font-extrabold text-gray-800">{totalRoutesCount}</span>
          </div>
        </div>

        {/* Active Routes */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Tuyến đang hoạt động
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">
              {activeRoutesCount} / {totalRoutesCount}
            </span>
          </div>
        </div>

        {/* Avg Distance */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Khoảng cách trung bình
            </span>
            <span className="text-2xl font-extrabold text-amber-700">{avgDistance} km</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <form onSubmit={handleSearchSubmit} className="relative w-full lg:w-96">
            <input
              type="text"
              placeholder="Tìm kiếm theo mã, tên tuyến..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <button type="submit" className="absolute left-3 top-2.5 text-gray-400 hover:text-primary">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
            <div className="flex items-center gap-1.5 text-gray-500 text-sm">
              <Filter className="w-4 h-4" />
              <span>Bộ lọc:</span>
            </div>

            {/* Departure Filter */}
            <select
              value={selectedDeparture}
              onChange={(e) => {
                setSelectedDeparture(e.target.value);
                setPagination(prev => ({ ...prev, page: 1 }));
              }}
              className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary max-w-xs"
            >
              <option value="">Tất cả Bến đi</option>
              {stations.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.province})
                </option>
              ))}
            </select>

            {/* Arrival Filter */}
            <select
              value={selectedArrival}
              onChange={(e) => {
                setSelectedArrival(e.target.value);
                setPagination(prev => ({ ...prev, page: 1 }));
              }}
              className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary max-w-xs"
            >
              <option value="">Tất cả Bến đến</option>
              {stations.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.province})
                </option>
              ))}
            </select>

            {/* Active Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPagination(prev => ({ ...prev, page: 1 }));
              }}
              className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="all">Tất cả Trạng thái</option>
              <option value="active">Đang hoạt động</option>
              <option value="inactive">Tạm ngưng</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Table */}
      {error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center font-medium">
          {error}
          <button 
            onClick={fetchRoutes}
            className="ml-4 underline hover:text-red-900"
          >
            Thử lại
          </button>
        </div>
      ) : (
        <RouteTable
          routes={routes}
          onEdit={handleOpenEditModal}
          onToggleStatus={handleToggleStatus}
          loading={loading}
          totalElements={pagination.totalItems}
        />
      )}

      {/* Pagination Controls */}
      {!loading && !error && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Hiển thị {routes.length} / {pagination.totalItems} tuyến đường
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
      <RouteFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSaveRoute}
        route={selectedRoute}
      />
    </div>
  );
};

export default RouteManagementPage;
