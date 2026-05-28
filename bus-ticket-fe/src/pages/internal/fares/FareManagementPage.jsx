import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Banknote, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  Globe
} from 'lucide-react';
import fareApi from '../../../api/fareApi';
import routeApi from '../../../api/routeApi';
import FareTable from './components/FareTable';
import FareFormModal from './components/FareFormModal';
import SuggestFareCard from './components/SuggestFareCard';
import { useAuth } from '../../../context/AuthContext';

const FareManagementPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // State for fares data
  const [fares, setFares] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter State (Applied Architecture)
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState({
    keyword: '',
    routeId: '',
    busType: '',
    active: 'all'
  });

  // Pagination State
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFare, setSelectedFare] = useState(null);

  // Fetch routes for filter and form
  const fetchRoutes = async () => {
    try {
      // Assuming routeApi.getAllRoutes allows getting all active routes
      const response = await routeApi.getAllRoutes({ active: true, size: 1000 });
      if (response && Array.isArray(response.content)) {
        setRoutes(response.content);
      }
    } catch (err) {

    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  // Fetch Fares with params
  const fetchFares = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.limit,
        keyword: filters.keyword || undefined,
        routeId: filters.routeId || undefined,
        busType: filters.busType || undefined,
        active: filters.active === 'all' ? undefined : (filters.active === 'active' ? true : false)
      };
      
      const response = await fareApi.getAllFares(params);
      
      // Response structure depends on ApiResponse wrapper
      const data = response.data || response;
      
      if (data && Array.isArray(data.content)) {
        const content = data.content;
        const totalElements = data.totalElements !== undefined ? data.totalElements : 0;
        const totalPages = data.totalPages !== undefined ? data.totalPages : 1;

        if (content.length === 0 && totalElements > 0 && pagination.page > 1) {
          setPagination(prev => ({ ...prev, page: 1 }));
          return;
        }

        setFares(content);
        setError(null);
        setPagination(prev => ({
          ...prev,
          totalPages: totalPages,
          totalItems: totalElements
        }));
      } else {
        setError('Tải danh sách giá vé thất bại: Định dạng dữ liệu không hợp lệ');
      }
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải danh sách giá vé thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFares();
  }, [pagination.page, filters]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters(prev => ({ ...prev, keyword: searchInput.trim() }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, page: newPage }));
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  // Add/Edit trigger
  const handleOpenAddModal = () => {
    setSelectedFare(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (fare) => {
    setSelectedFare(fare);
    setIsModalOpen(true);
  };

  // Save Fare
  const handleSaveFare = async (data) => {
    try {
      if (selectedFare) {
        await fareApi.updateFare(selectedFare.id, data);
      } else {
        await fareApi.createFare(data);
      }
      setIsModalOpen(false);
      // Reload
      fetchFares();
    } catch (err) {

      const msg = err.response?.data?.message || 'Tạo/cập nhật giá vé thất bại';
      alert(msg);
      throw err; // throw to let modal handle loading state if needed
    }
  };

  // Toggle status
  const handleToggleStatus = async (fare) => {
    const actionText = fare.active ? 'vô hiệu hóa' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} bảng giá này không?`)) {
      return;
    }
    try {
      const nextStatus = !fare.active; // boolean toggle
      await fareApi.updateFareStatus(fare.id, nextStatus);
      // Reload fares to reflect changes in pagination/filtering
      fetchFares();
    } catch (err) {

      alert(err.response?.data?.message || err.message || 'Đổi trạng thái giá vé thất bại');
    }
  };

  // Stats calculation
  const totalFares = pagination.totalItems;
  const activeFaresCount = fares.filter(f => f.active).length;

  return (
    <div className="space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Banknote className="w-7 h-7 text-primary" />
            <span>Quản Lý Giá Vé</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Xem, thêm mới, cập nhật bảng giá cơ bản cho các loại xe theo tuyến đường.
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
          title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Thêm cấu hình giá mới"}
        >
          <Plus className="w-5 h-5" />
          <span>Thêm Bảng Giá</span>
        </button>
      </div>

      {/* Suggest Fare Section */}
      <SuggestFareCard routes={routes} />

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col xl:flex-row gap-4 items-center justify-between">
        <form onSubmit={handleSearchSubmit} className="relative w-full xl:w-80">
          <input
            type="text"
            placeholder="Tìm kiếm mã giá vé..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <button type="submit" className="absolute left-3 top-2.5 text-gray-400 hover:text-primary">
            <Search className="w-4 h-4" />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto justify-end">
          <div className="flex items-center gap-1.5 text-gray-500 text-sm hidden md:flex">
            <Filter className="w-4 h-4" />
            <span>Bộ lọc:</span>
          </div>

          <select
            value={filters.routeId}
            onChange={(e) => handleFilterChange('routeId', e.target.value)}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="">Tất cả Tuyến đường</option>
            {routes.map((route) => (
              <option key={route.id} value={route.id}>
                {route.code} - {route.name}
              </option>
            ))}
          </select>

          <select
            value={filters.busType}
            onChange={(e) => handleFilterChange('busType', e.target.value)}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="">Tất cả Loại xe</option>
            <option value="SEAT_16">Xe ghế ngồi 16 chỗ</option>
            <option value="SEAT_29">Xe ghế ngồi 29 chỗ</option>
            <option value="SEAT_45">Xe ghế ngồi 45 chỗ</option>
            <option value="SLEEPER_34">Xe giường nằm 34 chỗ</option>
            <option value="SLEEPER_40">Xe giường nằm 40 chỗ</option>
            <option value="VIP_22">Xe VIP 22 chỗ</option>
          </select>


          <select
            value={filters.active}
            onChange={(e) => handleFilterChange('active', e.target.value)}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="all">Trạng thái</option>
            <option value="active">Đang áp dụng</option>
            <option value="inactive">Tạm ngưng</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      {error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center font-medium">
          {error}
          <button 
            onClick={fetchFares}
            className="ml-4 underline hover:text-red-900"
          >
            Thử lại
          </button>
        </div>
      ) : (
        <FareTable
          fares={fares}
          onEdit={handleOpenEditModal}
          onToggleStatus={handleToggleStatus}
          loading={loading}
          totalElements={pagination.totalItems}
          isAdmin={isAdmin}
          onViewDetail={(id) => navigate(`/internal/admin/fares/${id}`)}
        />
      )}

      {/* Pagination controls */}
      {!loading && !error && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Hiển thị {fares.length} / {pagination.totalItems} kết quả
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
      <FareFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSaveFare}
        fare={selectedFare}
        routes={routes}
      />
    </div>
  );
};

export default FareManagementPage;
