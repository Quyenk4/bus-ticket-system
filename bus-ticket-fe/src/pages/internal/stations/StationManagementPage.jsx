import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  MapPinOff,
  Globe
} from 'lucide-react';
import stationApi from '../../../api/stationApi';
import StationTable from './components/StationTable';
import StationFormModal from './components/StationFormModal';
import { useAuth } from '../../../context/AuthContext';

const StationManagementPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  // State for stations data
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'active', 'inactive'
  const [provinces, setProvinces] = useState([]);

  // Pagination State
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStation, setSelectedStation] = useState(null);

  // Fetch Stations with params
  const fetchStations = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page - 1,
        size: pagination.limit,
        search: searchQuery.trim() || undefined,
        province: selectedProvince || undefined,
        active: statusFilter === 'all' ? undefined : (statusFilter === 'active' ? true : false)
      };
      
      const response = await stationApi.getAllStations(params);
      
      if (response && Array.isArray(response.content)) {
        const content = response.content;
        const totalElements = response.totalElements !== undefined ? response.totalElements : 0;
        const totalPages = response.totalPages !== undefined ? response.totalPages : 1;

        if (content.length === 0 && totalElements > 0 && pagination.page > 1) {
          setPagination(prev => ({ ...prev, page: 1 }));
          return;
        }

        setStations(content);
        setError(null);
        setPagination(prev => ({
          ...prev,
          totalPages: totalPages,
          totalItems: totalElements
        }));
      } else {
        setError('Lấy danh sách bến xe thất bại: Định dạng dữ liệu không hợp lệ');
      }
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra khi kết nối máy chủ');
    } finally {
      setLoading(false);
    }
  };

  // Fetch all provinces for filtering
  const fetchProvinces = async () => {
    try {
      // Get all stations (unpaginated/large limit) to extract unique provinces
      const response = await stationApi.getAllStations({ page: 0, size: 1000 });
      if (response && Array.isArray(response.content)) {
        const uniqueProvinces = [
          ...new Set(response.content.map((s) => s.province))
        ].filter(Boolean).sort();
        setProvinces(uniqueProvinces);
      }
    } catch (err) {
      // silently handled
    }
  };

  useEffect(() => {
    fetchProvinces();
  }, []);

  useEffect(() => {
    fetchStations();
  }, [pagination.page, selectedProvince, statusFilter,searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchStations();
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, page: newPage }));
    }
  };

  // Add/Edit trigger
  const handleOpenAddModal = () => {
    setSelectedStation(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (station) => {
    setSelectedStation(station);
    setIsModalOpen(true);
  };

  // Save Station
  const handleSaveStation = async (data) => {
    if (selectedStation) {
      await stationApi.updateStation(selectedStation.id, data);
    } else {
      await stationApi.createStation(data);
    }
    // Reload
    fetchStations();
    fetchProvinces();
  };

  // Toggle status
  const handleToggleStatus = async (station) => {
    const actionText = station.active ? 'vô hiệu hóa' : 'kích hoạt lại';
    if (!window.confirm(`Bạn có chắc muốn ${actionText} bến xe này không?`)) {
      return;
    }
    try {
      const nextStatus = station.active ? 'INACTIVE' : 'ACTIVE';
      await stationApi.updateStationStatus(station.id, nextStatus);
      // Reload stations to reflect changes in pagination/filtering
      fetchStations();
    } catch (err) {

      alert(err.message || 'Có lỗi xảy ra khi đổi trạng thái');
    }
  };

  // Stats calculation
  const totalStations = pagination.totalItems;
  const activeStations = stations.filter(s => s.active).length; // simple UI calculation based on current visible list or full count
  const uniqueProvincesCount = provinces.length || 0;

  return (
    <div className="space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <MapPin className="w-7 h-7 text-primary" />
            <span>Quản Lý Bến Xe</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Xem, thêm mới, cập nhật thông tin bến xe và quản lý điểm đón/trả nội bộ.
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
          title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Thêm bến xe mới"}
        >
          <Plus className="w-5 h-5" />
          <span>Thêm Bến Xe Mới</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Stations */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Tổng số bến xe
            </span>
            <span className="text-2xl font-extrabold text-gray-800">{totalStations}</span>
          </div>
        </div>

        {/* Active Stations */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Bến xe hoạt động
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">
              {stations.filter(s => s.active).length} / {stations.length}
            </span>
          </div>
        </div>

        {/* Provinces */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Tỉnh / Thành phố
            </span>
            <span className="text-2xl font-extrabold text-amber-700">{uniqueProvincesCount}</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Tìm kiếm bến xe theo tên, mã..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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

          <select
            value={selectedProvince}
            onChange={(e) => {
              setSelectedProvince(e.target.value);
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="">Tất cả Tỉnh/Thành</option>
            {provinces.map((prov, i) => (
              <option key={i} value={prov}>
                {prov}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table */}
      {error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center font-medium">
          {error}
          <button 
            onClick={fetchStations}
            className="ml-4 underline hover:text-red-900"
          >
            Thử lại
          </button>
        </div>
      ) : (
        <StationTable
          stations={stations}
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
            Hiển thị {stations.length} / {pagination.totalItems} bến xe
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
      <StationFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSaveStation}
        station={selectedStation}
      />
    </div>
  );
};

export default StationManagementPage;
