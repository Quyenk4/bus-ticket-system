import React, { useState, useEffect } from 'react';
import { 
  IdCard, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import driverApi from '../../../api/driverApi';
import DriverTable from './components/DriverTable';
import DriverFormModal from './components/DriverFormModal';
import { useAuth } from '../../../context/AuthContext';

const DriverManagementPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // State for drivers data
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter State
  const [searchInput, setSearchInput] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');
  const [filters, setFilters] = useState({
    active: 'all',
    available: 'all',
    licenseClass: 'all'
  });

  // Stats State
  const [allDriversForStats, setAllDriversForStats] = useState([]);

  // Pagination State
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(searchInput);
      setPagination(prev => ({ ...prev, page: 1 }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch all drivers for system-wide stats
  const fetchStatsData = async () => {
    try {
      const response = await driverApi.getAllDrivers({ page: 0, size: 1000 });
      const pageData = response || {};
      const content = Array.isArray(pageData.content) 
        ? pageData.content 
        : Array.isArray(pageData) 
          ? pageData 
          : [];
      setAllDriversForStats(content);
    } catch (err) {
      // silently handled
    }
  };

  // Fetch drivers with pagination & filter parameters
  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.limit,
        keyword: debouncedKeyword || undefined,
        active: filters.active === 'all' ? undefined : filters.active === 'active',
        available: filters.available === 'all' ? undefined : filters.available === 'available',
        licenseClass: filters.licenseClass === 'all' ? undefined : filters.licenseClass
      };

      const response = await driverApi.getAllDrivers(params);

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

      setDrivers(content);
      setError(null);
      setPagination(prev => ({
        ...prev,
        totalPages: totalPages,
        totalItems: totalElements
      }));
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Tải danh sách tài xế thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatsData();
  }, []);

  useEffect(() => {
    fetchDrivers();
  }, [pagination.page, debouncedKeyword, filters.active, filters.available, filters.licenseClass]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  const handleOpenAddModal = () => {
    setSelectedDriver(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (driver) => {
    setSelectedDriver(driver);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDriver(null);
  };

  const handleModalSubmit = async (payload) => {
    try {
      if (selectedDriver) {
        await driverApi.updateDriver(selectedDriver.id, payload);
      } else {
        await driverApi.createDriver(payload);
      }
      handleCloseModal();
      fetchDrivers();
      fetchStatsData();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Tạo tài xế thất bại';
      alert(`Thao tác thất bại: ${msg}`);
    }
  };

  // Toggle status
  const handleToggleStatus = async (driver) => {
    const actionText = driver.active ? 'tạm ngưng' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} tài xế này không?`)) {
      return;
    }
    try {
      const nextStatus = !driver.active;
      await driverApi.updateDriverStatus(driver.id, nextStatus);
      fetchDrivers();
      fetchStatsData();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Đổi trạng thái tài xế thất bại';
      alert(msg);
    }
  };

  // Stats calculation
  const totalDrivers = allDriversForStats.length;
  const activeDrivers = allDriversForStats.filter(d => d.active).length;
  const availableDrivers = allDriversForStats.filter(d => d.available).length;

  return (
    <div className="space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <IdCard className="w-7 h-7 text-primary" />
            <span>Quản Lý Tài Xế</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Xem, thêm mới, cập nhật thông tin và điều phối trạng thái tài xế.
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
          title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Thêm tài xế mới"}
        >
          <Plus className="w-5 h-5" />
          <span>Thêm Tài Xế Mới</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary">
            <IdCard className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Tổng số tài xế
            </span>
            <span className="text-2xl font-extrabold text-gray-800">{totalDrivers}</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Đang hoạt động
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">
              {activeDrivers} / {totalDrivers}
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Sẵn sàng chạy chuyến
            </span>
            <span className="text-2xl font-extrabold text-blue-700">{availableDrivers}</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col xl:flex-row gap-4 items-center justify-between">
        <form onSubmit={handleSearchSubmit} className="relative w-full xl:w-80">
          <input
            type="text"
            placeholder="Tìm theo mã, tên, SĐT, bằng lái..."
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
            onChange={(e) => {
              setFilters(prev => ({ ...prev, active: e.target.value }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[150px]"
          >
            <option value="all">Tất cả Trạng thái</option>
            <option value="active">Đang hoạt động</option>
            <option value="inactive">Tạm ngưng</option>
          </select>

          <select
            value={filters.available}
            onChange={(e) => {
              setFilters(prev => ({ ...prev, available: e.target.value }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[150px]"
          >
            <option value="all">Tất cả Khả dụng</option>
            <option value="available">Sẵn sàng</option>
            <option value="unavailable">Đang bận</option>
          </select>

          <select
            value={filters.licenseClass}
            onChange={(e) => {
              setFilters(prev => ({ ...prev, licenseClass: e.target.value }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-[150px]"
          >
            <option value="all">Tất cả Hạng bằng</option>
            <option value="B2">Hạng B2</option>
            <option value="C">Hạng C</option>
            <option value="D">Hạng D</option>
            <option value="E">Hạng E</option>
            <option value="FC">Hạng FC</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      {error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center font-medium">
          {error}
          <button 
            onClick={fetchDrivers}
            className="ml-4 underline hover:text-red-900"
          >
            Thử lại
          </button>
        </div>
      ) : (
        <DriverTable
          drivers={drivers}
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
            Hiển thị {drivers.length} / {pagination.totalItems} tài xế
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
      <DriverFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleModalSubmit}
        driver={selectedDriver}
      />
    </div>
  );
};

export default DriverManagementPage;
