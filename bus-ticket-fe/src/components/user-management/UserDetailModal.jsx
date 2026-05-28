import React, { useEffect, useState } from 'react';
import { X, Mail, Phone, Calendar, Shield, CheckCircle2, History, AlertCircle, User, Award, FileText } from 'lucide-react';
import userManagementApi from '../../api/userManagementApi';
import { formatDateTime, formatCurrency } from '../../utils/formatters';
import UserRoleBadge from './UserRoleBadge';
import UserStatusBadge from './UserStatusBadge';

const UserDetailModal = ({ userId, onClose }) => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch detailed profile
        const profile = await userManagementApi.getById(userId);
        setUser(profile);
        
        // If customer, fetch booking history
        if (profile && profile.role === 'CUSTOMER') {
          const history = await userManagementApi.getBookingHistory(userId);
          setBookings(history || []);
        }
      } catch (err) {

        setError('Không thể tải thông tin chi tiết người dùng');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchDetails();
    }
  }, [userId]);

  // ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in select-none"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden relative max-h-[85vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50 flex-shrink-0">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Thông tin tài khoản</span>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-150 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {loading ? (
            <div className="space-y-4 animate-pulse">
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
              <div className="h-28 bg-gray-100 rounded-xl"></div>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center text-center py-10 space-y-3">
              <AlertCircle className="w-10 h-10 text-rose-500" />
              <p className="text-sm font-semibold text-gray-700">{error}</p>
            </div>
          ) : !user ? (
            <div className="text-center py-10 text-gray-400 text-sm font-medium">
              Không tìm thấy thông tin người dùng
            </div>
          ) : (
            <div className="space-y-6">
              {/* Profile Card Summary */}
              <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center text-primary font-black text-base border border-primary/20 flex-shrink-0 shadow-sm">
                  {getInitials(user.fullName)}
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-800 text-lg">{user.fullName}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <UserRoleBadge role={user.role} />
                    <UserStatusBadge active={user.active} />
                  </div>
                </div>
              </div>

              {/* Core Information Details */}
              <div className="bg-gray-50 border border-gray-200/60 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4.5 h-4.5 text-gray-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Email</span>
                    <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate block">{user.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 min-w-0">
                  <Phone className="w-4.5 h-4.5 text-gray-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Điện thoại</span>
                    <span className="text-xs sm:text-sm font-semibold text-gray-700 block">{user.phoneNumber || user.phone || 'Chưa cung cấp'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 min-w-0">
                  <Calendar className="w-4.5 h-4.5 text-gray-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Thành viên từ</span>
                    <span className="text-xs sm:text-sm font-semibold text-gray-700 block">{formatDateTime(user.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 min-w-0">
                  <Shield className="w-4.5 h-4.5 text-gray-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Mã số tài khoản</span>
                    <span className="text-[11px] font-mono font-semibold text-gray-700 block truncate">{user.userId}</span>
                  </div>
                </div>
              </div>

              {/* Linked Driver Details (If Driver) */}
              {user.role === 'DRIVER' && (
                <div className="bg-emerald-50/30 border border-emerald-200/50 rounded-2xl p-5 space-y-3">
                  <h4 className="font-bold text-emerald-800 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-emerald-100 pb-2 select-none">
                    <Award className="w-4 h-4 text-emerald-600" />
                    <span>Hồ sơ tài xế liên kết</span>
                  </h4>
                  
                  {user.linkedDriverInfo ? (
                    <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-medium">
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Tên tài xế</span>
                        <span className="text-gray-700 font-semibold">{user.linkedDriverInfo.driverName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Mã tài xế</span>
                        <span className="text-gray-700 font-mono font-semibold">{user.linkedDriverInfo.driverCode}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Hạng bằng</span>
                        <span className="text-gray-700 font-semibold">{user.linkedDriverInfo.licenseClass || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Điện thoại</span>
                        <span className="text-gray-700">{user.linkedDriverInfo.driverPhone || 'N/A'}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 font-medium py-1">Tài khoản này chưa được liên kết với hồ sơ tài xế thực tế.</p>
                  )}
                </div>
              )}

              {/* Booking History (If Customer) */}
              {user.role === 'CUSTOMER' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-400 text-xs uppercase tracking-wider flex items-center gap-1.5 select-none">
                    <History className="w-4 h-4 text-primary" />
                    <span>Lịch sử đặt vé ({bookings.length})</span>
                  </h4>
                  
                  {bookings.length === 0 ? (
                    <div className="p-6 text-center border border-dashed border-gray-200 rounded-xl text-xs text-gray-400 select-none">
                      Chưa có lịch sử đặt vé nào.
                    </div>
                  ) : (
                    <div className="border border-gray-200 rounded-xl overflow-hidden max-h-48 overflow-y-auto custom-scrollbar">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-gray-50 border-b border-gray-100">
                          <tr>
                            <th className="px-4 py-2.5 font-bold text-gray-500">Mã Booking</th>
                            <th className="px-4 py-2.5 font-bold text-gray-500">Tuyến đường</th>
                            <th className="px-4 py-2.5 font-bold text-gray-500">Số ghế</th>
                            <th className="px-4 py-2.5 font-bold text-gray-500 text-right">Tổng tiền</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {bookings.map((b) => (
                            <tr key={b.bookingId} className="hover:bg-gray-50/50">
                              <td className="px-4 py-2 font-bold text-gray-800">{b.bookingCode}</td>
                              <td className="px-4 py-2 text-gray-600 font-medium">{b.routeName}</td>
                              <td className="px-4 py-2 text-gray-500">{b.seatCount}</td>
                              <td className="px-4 py-2 text-primary font-bold text-right">{formatCurrency(b.totalAmount)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-2 flex-shrink-0">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetailModal;
