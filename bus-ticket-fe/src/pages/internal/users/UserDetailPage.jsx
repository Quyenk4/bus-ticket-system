import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Calendar, Shield, Award, History, Edit3, ArrowLeft, AlertCircle } from 'lucide-react';
import userManagementApi from '../../../api/userManagementApi';
import { toast } from 'react-hot-toast';
import { formatDateTime, formatCurrency } from '../../../utils/formatters';
import UserRoleBadge from '../../../components/user-management/UserRoleBadge';
import UserStatusBadge from '../../../components/user-management/UserStatusBadge';

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const res = await userManagementApi.getById(id);
      setUser(res);
      
      // if customer, load booking history
      if (res && res.role === 'CUSTOMER') {
        const bh = await userManagementApi.getBookingHistory(id);
        setBookings(bh || []);
      }
    } catch (e) {

      toast.error('Không tải được thông tin người dùng');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  if (loading) return <div className="p-6 text-gray-500 font-semibold animate-pulse">Đang tải hồ sơ chi tiết...</div>;
  if (!user) return <div className="p-6 text-rose-600 font-semibold">Không tìm thấy người dùng</div>;

  return (
    <div className="space-y-6 select-none">
      {/* Title bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center text-primary font-black text-lg border border-primary/20 shadow-sm flex-shrink-0">
            {getInitials(user.fullName)}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">{user.fullName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <UserRoleBadge role={user.role} />
              <UserStatusBadge active={user.active} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => navigate('/internal/admin/users')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại</span>
          </button>
          <button 
            onClick={() => navigate(`/internal/admin/users/${id}/edit`)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>Chỉnh sửa</span>
          </button>
        </div>
      </div>

      {/* Profile Details Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Profile Card and Linked Driver */}
        <div className="lg:col-span-1 space-y-6">
          {/* Card: Account Contact Details */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
            <h3 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-2 select-none">
              Thông tin liên hệ
            </h3>
            
            <div className="space-y-4 text-sm font-medium">
              <div className="flex items-start gap-2.5 min-w-0">
                <Mail className="w-4.5 h-4.5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Email</span>
                  <span className="text-gray-700 block truncate">{user.email}</span>
                </div>
              </div>
              
              <div className="flex items-start gap-2.5 min-w-0">
                <Phone className="w-4.5 h-4.5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Điện thoại</span>
                  <span className="text-gray-700 block">{user.phoneNumber || user.phone || 'Chưa thiết lập'}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 min-w-0">
                <Calendar className="w-4.5 h-4.5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Ngày tạo tài khoản</span>
                  <span className="text-gray-700 block">{formatDateTime(user.createdAt)}</span>
                </div>
              </div>
              
              <div className="flex items-start gap-2.5 min-w-0">
                <Shield className="w-4.5 h-4.5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Mã số tài khoản</span>
                  <span className="text-[11px] font-mono block truncate text-gray-600">{user.userId}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card: Linked Driver Info (if role is DRIVER) */}
          {user.role === 'DRIVER' && (
            <div className="bg-emerald-50/20 border border-emerald-200/50 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-emerald-800 text-sm border-b border-emerald-100 pb-2 flex items-center gap-2">
                <Award className="w-4.5 h-4.5 text-emerald-600" />
                <span>Hồ sơ tài xế liên kết</span>
              </h3>

              {user.linkedDriverInfo ? (
                <div className="space-y-3.5 text-xs sm:text-sm font-medium">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Tên tài xế</span>
                    <span className="text-gray-800 font-semibold">{user.linkedDriverInfo.driverName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Mã số tài xế</span>
                    <span className="text-gray-800 font-mono font-semibold">{user.linkedDriverInfo.driverCode}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Hạng giấy phép</span>
                    <span className="text-gray-800 font-semibold">{user.linkedDriverInfo.licenseClass || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Điện thoại liên hệ</span>
                    <span className="text-gray-800">{user.linkedDriverInfo.driverPhone || 'N/A'}</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2.5 text-xs text-gray-400 leading-normal font-medium">
                  <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span>Tài khoản này chưa được liên kết với bất kỳ hồ sơ tài xế nào trên hệ thống.</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column (span-2): Booking history logs for customers */}
        {user.role === 'CUSTOMER' && (
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-3 flex items-center gap-2 select-none">
                <History className="w-4.5 h-4.5 text-primary" />
                <span>Lịch sử đặt vé ({bookings.length})</span>
              </h3>

              {bookings.length === 0 ? (
                <div className="p-10 text-center border border-dashed border-gray-200 rounded-2xl text-sm text-gray-400 select-none">
                  Hành khách chưa ghi nhận bất kỳ lịch sử đặt vé nào trong hệ thống.
                </div>
              ) : (
                <div className="border border-gray-200 rounded-xl overflow-hidden overflow-x-auto w-full">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-3 font-bold text-gray-500 uppercase tracking-wider text-xs">Mã Booking</th>
                        <th className="px-6 py-3 font-bold text-gray-500 uppercase tracking-wider text-xs">Tuyến di chuyển</th>
                        <th className="px-6 py-3 font-bold text-gray-500 uppercase tracking-wider text-xs">Lượng ghế</th>
                        <th className="px-6 py-3 font-bold text-gray-500 uppercase tracking-wider text-xs text-right">Tổng thanh toán</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {bookings.map((b) => (
                        <tr key={b.bookingId} className="hover:bg-gray-50/50">
                          <td className="px-6 py-4 font-bold text-gray-900">{b.bookingCode}</td>
                          <td className="px-6 py-4 text-gray-700 font-semibold">{b.routeName}</td>
                          <td className="px-6 py-4 text-gray-500 font-medium">{b.seatCount} ghế</td>
                          <td className="px-6 py-4 text-primary font-black text-right">{formatCurrency(b.totalAmount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetailPage;
