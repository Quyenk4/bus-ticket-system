import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bus, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  XCircle,
  Globe,
  Layers
} from 'lucide-react';
import busApi from '../../../api/busApi';
import BusTable from './components/BusTable';
import BusFormModal from './components/BusFormModal';
import { useAuth } from '../../../context/AuthContext';

const BusManagementPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // State for buses data
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter State
  const [searchInput, setSearchInput] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');
  const [filters, setFilters] = useState({
    active: 'all',
    busType: 'all'
  });

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(searchInput);
      setPagination(prev => ({ ...prev, page: 1 }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Stats State
  const [allBusesForStats, setAllBusesForStats] = useState([]);

  // Pagination State
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);

  // Fetch all buses for system-wide stats
  const fetchStatsData = async () => {
    try {
      const response = await busApi.getAllBuses({ page: 0, size: 1000 });
      if (response && Array.isArray(response.content)) {
        setAllBusesForStats(response.content);
      }
    } catch (err) {
      // silently handled
    }
  };

  // Fetch buses with pagination & filter parameters
  const fetchBuses = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.limit,
        keyword: debouncedKeyword || undefined,
        active: filters.active === 'all' ? undefined : filters.active === 'active',
        busType: filters.busType === 'all' ? undefined : filters.busType
      };

      const response = await busApi.getAllBuses(params);

      if (response && Array.isArray(response.content)) {
        const content = response.content;
        const totalElements = response.totalElements !== undefined ? response.totalElements : 0;
        const totalPages = response.totalPages !== undefined ? response.totalPages : 1;

        if (content.length === 0 && totalElements > 0 && pagination.page > 1) {
          setPagination(prev => ({ ...prev, page: 1 }));
          return;
        }

        setBuses(content);
        setError(null);
        setPagination(prev => ({
          ...prev,
          totalPages: totalPages,
          totalItems: totalElements
        }));
      } else {
        setError('Lấy danh sách xe thất bại: Định dạng dữ liệu không hợp lệ');
      }
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra khi kết nối máy chủ');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatsData();
  }, []);

  useEffect(() => {
    fetchBuses();
  }, [pagination.page, debouncedKeyword, filters.active, filters.busType]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  const handleOpenAddModal = () => {
    setSelectedBus(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (bus) => {
    setSelectedBus(bus);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBus(null);
  };

  const handleModalSubmit = async (payload) => {
    try {
      if (selectedBus) {
        await busApi.updateBus(selectedBus.id, payload);
      } else {
        await busApi.createBus(payload);
      }
      handleCloseModal();
      fetchBuses();
      fetchStatsData();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Có lỗi xảy ra';
      alert(`Thao tác thất bại: ${msg}`);
    }
  };

  // Toggle status
  const handleToggleStatus = async (bus) => {
    const actionText = bus.active ? 'tạm ngưng' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} xe này không?`)) {
      return;
    }
    try {
      const nextStatus = !bus.active;
      await busApi.updateBusStatus(bus.id, nextStatus);
      // Reload buses to reflect changes in pagination/filtering
      fetchBuses();
      fetchStatsData();
    } catch (err) {
      alert(err.message || 'Có lỗi xảy ra khi đổi trạng thái');
    }
  };

  // Stats calculation
  const totalBuses = allBusesForStats.length;
  const activeBuses = allBusesForStats.filter(b => b.active).length;
  const distinctBusTypes = new Set(allBusesForStats.map(b => b.busType)).size;

  return (
    <div className="space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Bus className="w-7 h-7 text-primary" />
            <span>Quản Lý Xe Khách</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Xem, thêm mới, cập nhật thông tin xe và quản lý cấu hình ghế.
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
          title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Thêm xe mới"}
        >
          <Plus className="w-5 h-5" />
          <span>Thêm Xe Mới</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Buses */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary">
            <Bus className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Tổng số xe
            </span>
            <span className="text-2xl font-extrabold text-gray-800">{totalBuses}</span>
          </div>
        </div>

        {/* Active Buses */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Xe đang hoạt động
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">
              {activeBuses} / {totalBuses}
            </span>
          </div>
        </div>

        {/* High-Class Buses -> Số loại xe đang dùng */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Số loại xe đang dùng
            </span>
            <span className="text-2xl font-extrabold text-purple-700">{distinctBusTypes}</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Tìm theo mã, tên, biển số..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <button type="submit" className="absolute left-3 top-2.5 text-gray-400 hover:text-primary">
            <Search className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-1.5 text-gray-500 text-sm">
            <Filter className="w-4 h-4" />
            <span>Bộ lọc:</span>
          </div>

          <select
            value={filters.active}
            onChange={(e) => {
              setFilters(prev => ({ ...prev, active: e.target.value }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="all">Tất cả Trạng thái</option>
            <option value="active">Đang hoạt động</option>
            <option value="inactive">Tạm ngưng</option>
          </select>

          <select
            value={filters.busType}
            onChange={(e) => {
              setFilters(prev => ({ ...prev, busType: e.target.value }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="all">Tất cả Loại xe</option>
            <option value="SEAT_16">Xe ghế ngồi 16 chỗ</option>
            <option value="SEAT_29">Xe ghế ngồi 29 chỗ</option>
            <option value="SEAT_45">Xe ghế ngồi 45 chỗ</option>
            <option value="SLEEPER_34">Xe giường nằm 34 chỗ</option>
            <option value="SLEEPER_40">Xe giường nằm 40 chỗ</option>
            <option value="VIP_22">Xe VIP 22 chỗ</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      {error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center font-medium">
          {error}
          <button 
            onClick={fetchBuses}
            className="ml-4 underline hover:text-red-900"
          >
            Thử lại
          </button>
        </div>
      ) : (
        <BusTable
          buses={buses}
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
            Hiển thị {buses.length} / {pagination.totalItems} phương tiện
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
      <BusFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleModalSubmit}
        bus={selectedBus}
      />
    </div>
  );
};

export default BusManagementPage;
