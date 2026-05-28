import React from 'react';
import { Edit2, Eye, Power, PowerOff } from 'lucide-react';

const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const typeLabels = {
  SEAT_16: 'Xe ghế ngồi 16 chỗ',
  SEAT_29: 'Xe ghế ngồi 29 chỗ',
  SEAT_45: 'Xe ghế ngồi 45 chỗ',
  SLEEPER_34: 'Xe giường nằm 34 chỗ',
  SLEEPER_40: 'Xe giường nằm 40 chỗ',
  VIP_22: 'Xe VIP 22 chỗ'
};

const FareTable = ({ fares, onEdit, onToggleStatus, loading, totalElements, isAdmin, onViewDetail }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-8 text-center text-gray-500">Đang tải dữ liệu...</div>
      </div>
    );
  }

  if (totalElements === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-8 text-center text-gray-500">
          Không tìm thấy cấu hình giá vé nào phù hợp.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-gray-200 uppercase text-xs tracking-wider">
            <tr>
              <th className="px-4 py-4 w-16 text-center">STT</th>
              <th className="px-4 py-4">Mã Giá Vé</th>
              <th className="px-4 py-4">Tuyến Đường</th>
              <th className="px-4 py-4">Loại Xe</th>
              <th className="px-4 py-4 text-right">Giá Vé</th>
              <th className="px-4 py-4 text-center">Trạng Thái</th>
              <th className="px-4 py-4 text-center w-28">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {fares.map((fare, index) => (
              <tr 
                key={fare.id} 
                className="hover:bg-gray-50/80 transition-colors duration-150"
              >
                <td className="px-4 py-3 text-center text-gray-500 font-medium">
                  {index + 1}
                </td>
                <td className="px-4 py-3 font-semibold text-gray-900">
                  {fare.code}
                </td>
                <td className="px-4 py-3">
                  <span className="truncate max-w-[200px] block" title={fare.routeName || fare.routeId}>
                    {fare.routeName || fare.routeId}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {typeLabels[fare.busType] || fare.busType}
                </td>
                <td className="px-4 py-3 text-right font-medium text-emerald-600">
                  {formatCurrency(fare.price)}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                      fare.active
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-red-50 text-red-700 border-red-200'
                    }`}
                  >
                    {fare.active ? 'Đang áp dụng' : 'Tạm ngưng'}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onViewDetail(fare.id)}
                      className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary-50 rounded-lg transition-colors"
                      title="Xem chi tiết"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={() => onEdit(fare)}
                      disabled={!isAdmin}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isAdmin 
                          ? 'text-gray-400 hover:text-amber-500 hover:bg-amber-50'
                          : 'text-gray-300 cursor-not-allowed'
                      }`}
                      title={!isAdmin ? "Bạn không có quyền thực hiện chức năng này" : "Sửa"}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onToggleStatus(fare)}
                      disabled={!isAdmin}
                      className={`p-1.5 rounded-lg transition-colors ${
                        !isAdmin 
                          ? 'text-gray-300 cursor-not-allowed'
                          : fare.active
                            ? 'text-emerald-500 hover:bg-emerald-50'
                            : 'text-red-500 hover:bg-red-50'
                      }`}
                      title={
                        !isAdmin 
                          ? "Bạn không có quyền thực hiện chức năng này" 
                          : (fare.active ? 'Tạm ngưng' : 'Kích hoạt lại')
                      }
                    >
                      {fare.active ? (
                        <Power className="w-4 h-4" />
                      ) : (
                        <PowerOff className="w-4 h-4" />
                      )}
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

export default FareTable;
