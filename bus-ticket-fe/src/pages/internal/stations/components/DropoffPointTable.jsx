import React, { useState } from 'react';
import { Edit2, Plus, Navigation } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { useAuth } from '../../../../context/AuthContext';

const DropoffPointTable = ({ points, onAdd, onEdit, onToggleStatus, loading }) => {
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'active', 'inactive'

  const getStaffTitle = () => {
    return !isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "";
  };

  const filteredPoints = points.filter(point => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'active') return point.active === true;
    if (statusFilter === 'inactive') return point.active === false;
    return true;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-3 text-sm text-gray-500 font-medium">Đang tải điểm trả...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header section inside Tab */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <h4 className="text-base font-bold text-gray-800">Danh Sách Điểm Trả</h4>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Trạng thái:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg text-xs px-2.5 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
            >
              <option value="all">Tất cả</option>
              <option value="active">Đang hoạt động</option>
              <option value="inactive">Tạm ngưng</option>
            </select>
          </div>
        </div>

        <button
          onClick={onAdd}
          disabled={!isAdmin}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all duration-200 ${
            isAdmin
              ? 'bg-primary hover:bg-primary-dark text-white'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
          }`}
          title={getStaffTitle() || 'Thêm điểm trả mới'}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Thêm Điểm Trả</span>
        </button>
      </div>

      {filteredPoints.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-400 text-sm">
            {points.length === 0 
              ? "Chưa có điểm trả nào được đăng ký cho bến xe này." 
              : "Không tìm thấy điểm trả nào khớp với bộ lọc."}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[850px]">
              <thead>
                <tr className="bg-gray-50/75 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-3.5 text-center w-16">Thứ Tự</th>
                  <th className="px-6 py-3.5">Tên Điểm Trả</th>
                  <th className="px-6 py-3.5">Địa Chỉ</th>
                  <th className="px-6 py-3.5 text-center">Tọa Độ (Vĩ / Kinh)</th>
                  <th className="px-6 py-3.5 text-center">Trạng Thái</th>
                  <th className="px-6 py-3.5 text-right w-44">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {filteredPoints
                  .sort((a, b) => a.displayOrder - b.displayOrder)
                  .map((point) => (
                    <tr key={point.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-3.5 text-center font-semibold text-gray-500">
                        {point.displayOrder}
                      </td>
                      <td className="px-6 py-3.5 font-semibold text-gray-900">{point.name}</td>
                      <td className="px-6 py-3.5 text-gray-600 max-w-xs truncate" title={point.address}>
                        {point.address}
                      </td>
                      <td className="px-6 py-3.5 text-center text-gray-600 font-mono text-xs">
                        {point.latitude !== null && point.longitude !== null ? (
                          <div className="flex flex-col items-center gap-1">
                            <span className="font-semibold text-gray-800">{point.latitude}, {point.longitude}</span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                              Có bản đồ
                            </span>
                          </div>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-50 text-gray-400 border border-gray-200">
                            Chưa có tọa độ
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <StatusBadge active={point.active} />
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Google Maps link */}
                          {point.latitude !== null && point.longitude !== null && (
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${Number(point.latitude)},${Number(point.longitude)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg text-primary hover:bg-blue-50 transition-colors inline-flex items-center gap-1 text-xs font-bold"
                              title="Mở Google Maps"
                            >
                              <Navigation className="w-3 h-3" />
                              <span>Mở Google Maps</span>
                            </a>
                          )}

                          {/* Edit Button */}
                          <button
                            onClick={() => onEdit(point)}
                            disabled={!isAdmin}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isAdmin
                                ? 'text-gray-500 hover:text-amber-600 hover:bg-amber-50'
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                            title={getStaffTitle() || 'Sửa điểm trả'}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Toggle Status Button */}
                          <button
                            onClick={() => onToggleStatus(point)}
                            disabled={!isAdmin}
                            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                              isAdmin
                                ? point.active
                                  ? 'text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700'
                                  : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-700'
                                : 'text-gray-400 bg-gray-100 cursor-not-allowed'
                            }`}
                            title={getStaffTitle() || (point.active ? 'Vô hiệu hóa điểm trả' : 'Kích hoạt lại điểm trả')}
                          >
                            {point.active ? 'Vô hiệu hóa' : 'Kích hoạt lại'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default DropoffPointTable;
