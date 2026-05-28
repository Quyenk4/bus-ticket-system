import React, { useState, useEffect } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  Calendar,
  AlertCircle,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import checkInApi from '../../../api/checkInApi';

const CheckInLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const size = 10;

  // Search/Filter Inputs
  const [searchInput, setSearchInput] = useState('');
  const [resultFilter, setResultFilter] = useState('');
  const [checkedDateFrom, setCheckedDateFrom] = useState('');
  const [checkedDateTo, setCheckedDateTo] = useState('');

  // Applied Filters State
  const [appliedFilters, setAppliedFilters] = useState({
    keyword: '',
    result: '',
    checkedDateFrom: '',
    checkedDateTo: ''
  });

  useEffect(() => {
    fetchLogs();
  }, [appliedFilters, currentPage]);

  const fetchLogs = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page: currentPage - 1, // Client page 1 -> BE page 0
        size: size,
        keyword: appliedFilters.keyword || undefined,
        result: appliedFilters.result || undefined,
        checkedDateFrom: appliedFilters.checkedDateFrom ? `${appliedFilters.checkedDateFrom}T00:00:00` : undefined,
        checkedDateTo: appliedFilters.checkedDateTo ? `${appliedFilters.checkedDateTo}T23:59:59` : undefined
      };

      const res = await checkInApi.getLogs(params);
      if (res) {
        setLogs(res.content || []);
        setTotalPages(res.totalPages || 0);
        setTotalElements(res.totalElements || 0);
      }
    } catch (err) {

      setError(err.message || 'Tải dữ liệu nhật ký soát vé thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Reset page to 1 on new filter
    setAppliedFilters({
      keyword: searchInput,
      result: resultFilter,
      checkedDateFrom,
      checkedDateTo
    });
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setResultFilter('');
    setCheckedDateFrom('');
    setCheckedDateTo('');
    setCurrentPage(1);
    setAppliedFilters({
      keyword: '',
      result: '',
      checkedDateFrom: '',
      checkedDateTo: ''
    });
  };

  const renderResultBadge = (result) => {
    if (result === 'SUCCESS') {
      return (
        <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold shadow-sm">
          Thành công
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold shadow-sm">
        Thất bại
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Header section */}
      <div className="border-b border-gray-100 pb-4">
        <h1 className="text-2xl font-black text-gray-800 flex items-center gap-2">
          <History className="w-7 h-7 text-primary" />
          Lịch sử soát vé (Check-in Logs)
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Danh sách chi tiết nhật ký đối soát quét mã QR và xác nhận thủ công từ tài xế và nhân viên nhà xe.
        </p>
      </div>

      {/* Filters Form Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <form onSubmit={handleApplyFilters} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="md:col-span-2 relative">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Tìm kiếm từ khóa</label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Mã vé, chuyến, số ghế, người soát..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:outline-none transition-all text-gray-800"
                />
              </div>
            </div>

            {/* Result Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Kết quả quét</label>
              <select
                value={resultFilter}
                onChange={(e) => setResultFilter(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:outline-none transition-all text-gray-800 font-medium"
              >
                <option value="">Tất cả kết quả</option>
                <option value="SUCCESS">Thành công</option>
                <option value="FAILED">Thất bại</option>
              </select>
            </div>

            {/* Date From Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Từ ngày soát</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="date"
                  value={checkedDateFrom}
                  onChange={(e) => setCheckedDateFrom(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:outline-none transition-all text-gray-800 font-mono"
                />
              </div>
            </div>

            {/* Date To Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Đến ngày soát</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="date"
                  value={checkedDateTo}
                  onChange={(e) => setCheckedDateTo(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:outline-none transition-all text-gray-800 font-mono"
                />
              </div>
            </div>

          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-sm transition-all shadow-sm"
            >
              Đặt lại
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white hover:bg-primary-dark font-bold rounded-xl text-sm transition-all shadow"
            >
              <Filter className="w-4 h-4" />
              Lọc nhật ký
            </button>
          </div>
        </form>
      </div>

      {/* Main logs display */}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse leading-normal">
            <thead>
              <tr className="bg-gray-50 text-gray-500 font-bold text-xs uppercase tracking-wider border-b border-gray-200">
                <th className="py-4 px-6">Mã vé</th>
                <th className="py-4 px-6">Mã chuyến</th>
                <th className="py-4 px-6 text-center">Ghế</th>
                <th className="py-4 px-6">Kết quả</th>
                <th className="py-4 px-6">Người soát</th>
                <th className="py-4 px-6 text-center">Vai trò</th>
                <th className="py-4 px-6">Thời gian</th>
                <th className="py-4 px-6">Thông báo hệ thống</th>
              </tr>
            </thead>
            
            <tbody className="text-gray-700 text-sm divide-y divide-gray-100">
              
              {loading ? (
                // Skeleton loading rows
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="py-4 px-6"><div className="h-4 bg-gray-200 rounded w-28"></div></td>
                    <td className="py-4 px-6"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                    <td className="py-4 px-6 text-center"><div className="h-4 bg-gray-200 rounded w-10 mx-auto"></div></td>
                    <td className="py-4 px-6"><div className="h-6 bg-gray-200 rounded w-20"></div></td>
                    <td className="py-4 px-6"><div className="h-4 bg-gray-200 rounded w-28"></div></td>
                    <td className="py-4 px-6 text-center"><div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div></td>
                    <td className="py-4 px-6"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                    <td className="py-4 px-6"><div className="h-4 bg-gray-200 rounded w-44"></div></td>
                  </tr>
                ))
              ) : logs.length > 0 ? (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-gray-900 text-xs">
                      {log.ticketCode || 'N/A'}
                    </td>
                    <td className="py-4 px-6 font-mono text-gray-600 text-xs">
                      {log.tripCode || 'N/A'}
                    </td>
                    <td className="py-4 px-6 text-center font-black text-blue-700 text-sm">
                      {log.seatNumber || 'N/A'}
                    </td>
                    <td className="py-4 px-6">
                      {renderResultBadge(log.result)}
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-800">
                      {log.checkedInByName || 'Hệ thống'}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase">
                        {log.checkedInByRole || 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-gray-500 font-medium">
                      {new Date(log.checkedInAt).toLocaleString('vi-VN')}
                    </td>
                    <td className="py-4 px-6 text-xs text-gray-600 max-w-[200px] truncate" title={log.message}>
                      {log.message}
                    </td>
                  </tr>
                ))
              ) : (
                // Empty state view
                <tr>
                  <td colSpan="8" className="py-12 px-6 text-center text-gray-400 space-y-3">
                    <BookOpen className="w-12 h-12 mx-auto text-gray-300" />
                    <p className="font-semibold text-sm">Chưa có lịch sử soát vé</p>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto">Không tìm thấy dữ liệu soát vé nào khớp với bộ lọc tìm kiếm hiện tại.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-500 font-semibold uppercase">
              Tổng số bản ghi: <span className="text-gray-700">{totalElements}</span>
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1 || loading}
                className="p-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3.5 py-1.5 bg-primary text-white rounded-lg text-xs font-bold shadow flex items-center">
                Trang {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages || loading}
                className="p-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default CheckInLogsPage;
