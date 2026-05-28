import React from 'react';
import { Eye, Edit2, Power } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import TripStatusBadge from './TripStatusBadge';
import { useAuth } from '../../../../context/AuthContext';

const formatDateTime = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const TripTable = ({ trips, onEdit, onToggleStatus, loading, totalElements }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="animate-pulse flex flex-col">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 border-b border-gray-100 bg-gray-50/50 m-2 rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (!trips || trips.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Eye className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">Chưa có chuyến xe nào</h3>
        <p className="text-gray-500 text-sm max-w-sm">
          Hệ thống chưa có chuyến xe hoặc không có chuyến xe khớp với điều kiện lọc.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Mã Chuyến
              </th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Tuyến / Xe
              </th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Tài xế
              </th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Thời gian
              </th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Giá vé
              </th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">
                Ghế trống
              </th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {trips.map((trip) => (
              <tr 
                key={trip.id} 
                className="hover:bg-gray-50/80 transition-colors duration-150"
              >
                <td className="px-4 py-4">
                  <span className="font-semibold text-primary">{trip.code}</span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900 line-clamp-1" title={trip.routeName}>{trip.routeName || 'Chưa có dữ liệu'}</span>
                    <span className="text-sm text-gray-500 mt-1">
                      {trip.licensePlate || 'Chưa có dữ liệu'} ({trip.busName || ''})
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-800 line-clamp-1">{trip.driverName || 'Chưa có dữ liệu'}</span>
                    <span className="text-xs text-gray-500">{trip.driverPhone || ''}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-1 text-sm text-gray-600">
                    <span className="text-emerald-700 font-medium">Đi: {formatDateTime(trip.departureTime)}</span>
                    <span className="text-blue-700">Đến: {formatDateTime(trip.estimatedArrivalTime)}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm font-bold text-orange-600">{formatPrice(trip.ticketPrice)}</span>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className="text-sm font-bold text-gray-800">
                    {trip.availableSeats} <span className="text-gray-400 font-normal">/ {trip.totalSeats}</span>
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-2 items-start">
                    <TripStatusBadge type="status" value={trip.status} />
                    <TripStatusBadge type="active" value={trip.active} />
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/internal/admin/trips/${trip.id}`)}
                      className="p-1.5 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      title="Xem chi tiết"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onEdit(trip)}
                      disabled={!isAdmin || trip.status !== 'SCHEDULED'}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isAdmin && trip.status === 'SCHEDULED'
                          ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                          : 'text-gray-400 bg-gray-100 cursor-not-allowed'
                      }`}
                      title={
                        !isAdmin 
                          ? "Bạn không có quyền thực hiện chức năng này" 
                          : trip.status !== 'SCHEDULED' 
                            ? "Chỉ có thể chỉnh sửa chuyến xe khi còn ở trạng thái Đã lên lịch." 
                            : "Chỉnh sửa"
                      }
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onToggleStatus(trip)}
                      disabled={!isAdmin}
                      className={`p-1.5 rounded-lg transition-colors ${
                        !isAdmin
                          ? 'text-gray-400 bg-gray-100 cursor-not-allowed'
                          : trip.active
                            ? 'text-red-600 bg-red-50 hover:bg-red-100'
                            : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                      }`}
                      title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : (trip.active ? "Tạm ngưng" : "Kích hoạt lại")}
                    >
                      <Power className="w-4 h-4" />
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

export default TripTable;
