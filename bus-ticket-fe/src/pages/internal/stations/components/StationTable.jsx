import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Eye } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { useAuth } from '../../../../context/AuthContext';

const StationTable = ({ stations, onEdit, onToggleStatus, loading, totalElements }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const getStaffTitle = () => {
    return !isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "";
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 font-medium">Đang tải dữ liệu...</p>
      </div>
    );
  }

  if (stations.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-gray-200 shadow-sm">
        <p className="text-gray-400 text-lg">
          {totalElements === 0 ? "Chưa có bến xe nào" : "Không tìm thấy bến xe nào"}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/75 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="px-6 py-4">Mã</th>
              <th className="px-6 py-4">Tên Bến Xe</th>
              <th className="px-6 py-4">Địa Chỉ</th>
              <th className="px-6 py-4">Tỉnh / Thành</th>
              <th className="px-6 py-4 text-center">Trạng Thái</th>
              <th className="px-6 py-4 text-right">Thao Tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {stations.map((station) => (
              <tr key={station.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 font-mono font-bold text-gray-700">{station.code}</td>
                <td className="px-6 py-4 font-semibold text-gray-900">{station.name}</td>
                <td className="px-6 py-4 text-gray-600 max-w-xs truncate" title={station.address}>
                  {station.address}
                </td>
                <td className="px-6 py-4 text-gray-600">{station.province}</td>
                <td className="px-6 py-4 text-center">
                  <StatusBadge active={station.active} />
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {/* View Details */}
                    <button
                      onClick={() => navigate(`/internal/admin/stations/${station.id}`)}
                      className="p-1.5 text-gray-500 hover:text-primary hover:bg-primary-light/50 rounded-lg transition-colors"
                      title="Xem chi tiết điểm đón/trả"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => onEdit(station)}
                      disabled={!isAdmin}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isAdmin
                          ? 'text-gray-500 hover:text-amber-600 hover:bg-amber-50'
                          : 'text-gray-300 cursor-not-allowed'
                      }`}
                      title={getStaffTitle() || 'Chỉnh sửa bến xe'}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    {/* Toggle status */}
                    <button
                      onClick={() => onToggleStatus(station)}
                      disabled={!isAdmin}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        isAdmin
                          ? station.active
                            ? 'text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700'
                            : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-700'
                          : 'text-gray-400 bg-gray-100 cursor-not-allowed'
                      }`}
                      title={getStaffTitle() || (station.active ? 'Vô hiệu hóa bến xe' : 'Kích hoạt lại bến xe')}
                    >
                      {station.active ? 'Vô hiệu hóa' : 'Kích hoạt lại'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StationTable;
