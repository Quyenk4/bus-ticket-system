import React from 'react';
import { Eye, Edit2, Power } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DriverStatusBadge from './DriverStatusBadge';
import { useAuth } from '../../../../context/AuthContext';

const DriverTable = ({ drivers, onEdit, onToggleStatus, loading, totalElements }) => {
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

  if (!drivers || drivers.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Eye className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">Chưa có tài xế nào</h3>
        <p className="text-gray-500 text-sm max-w-sm">
          Bạn chưa thêm tài xế nào vào hệ thống hoặc không có tài xế nào khớp với điều kiện lọc.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Mã NV
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Họ và Tên
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Liên hệ
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Bằng Lái
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Kinh Nghiệm
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Trạng Thái
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {drivers.map((driver) => (
              <tr 
                key={driver.id} 
                className="hover:bg-gray-50/80 transition-colors duration-150"
              >
                <td className="px-6 py-4">
                  <span className="font-semibold text-primary">{driver.code}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-900">{driver.fullName}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-800">{driver.phone}</span>
                    {driver.email && <span className="text-xs text-gray-500">{driver.email}</span>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-purple-100 text-purple-800">
                    {driver.licenseClassLabel}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600 font-medium">
                    {driver.yearsOfExperience} năm
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-2 items-start">
                    <DriverStatusBadge type="active" value={driver.active} />
                    <DriverStatusBadge type="available" value={driver.available} />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/internal/admin/drivers/${driver.id}`)}
                      className="p-1.5 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      title="Xem chi tiết"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onEdit(driver)}
                      disabled={!isAdmin}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isAdmin
                          ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                          : 'text-gray-400 bg-gray-100 cursor-not-allowed'
                      }`}
                      title={isAdmin ? "Chỉnh sửa" : "Bạn không có quyền thực hiện chức năng này"}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onToggleStatus(driver)}
                      disabled={!isAdmin}
                      className={`p-1.5 rounded-lg transition-colors ${
                        !isAdmin
                          ? 'text-gray-400 bg-gray-100 cursor-not-allowed'
                          : driver.active
                            ? 'text-red-600 bg-red-50 hover:bg-red-100'
                            : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                      }`}
                      title={isAdmin ? (driver.active ? "Tạm ngưng" : "Kích hoạt lại") : "Bạn không có quyền thực hiện chức năng này"}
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

export default DriverTable;
