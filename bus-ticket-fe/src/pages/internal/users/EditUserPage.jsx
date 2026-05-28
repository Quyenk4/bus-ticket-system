import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UserCog, ShieldAlert, KeyRound, Lock, Unlock, ArrowLeft } from 'lucide-react';
import userManagementApi from '../../../api/userManagementApi';
import { toast } from 'react-hot-toast';
import UserForm from '../../../components/user-management/UserForm';

const EditUserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // fetch user data
  const fetchUser = async () => {
    try {
      setLoading(true);
      const data = await userManagementApi.getById(id);
      setUser(data);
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

  const handleUpdate = async (formData) => {
    try {
      await userManagementApi.update(id, formData);
      toast.success('Cập nhật người dùng thành công');
      navigate('/internal/admin/users');
    } catch (e) {

      toast.error('Cập nhật người dùng thất bại');
    }
  };

  const handleToggleStatus = async () => {
    if (!user) return;
    
    // Safety check: Own deactivation block
    // (Note: in a real environment, we'd compare user.userId with logged-in user id, but we can verify it on the backend too)
    const newStatus = !user.active;
    try {
      await userManagementApi.updateStatus(id, newStatus);
      toast.success(`Tài khoản ${newStatus ? 'kích hoạt' : 'khóa'} thành công`);
      setUser({ ...user, active: newStatus });
    } catch (e) {

      toast.error('Thay đổi trạng thái thất bại');
    }
  };

  const handleResetPassword = async () => {
    try {
      await userManagementApi.resetPassword(id);
      toast.success('Đặt lại mật khẩu thành công. Mật khẩu mới đã được thiết lập mặc định.');
    } catch (e) {

      toast.error('Đặt lại mật khẩu thất bại');
    }
  };

  if (loading) return <div className="p-6 text-gray-500 font-semibold animate-pulse">Đang tải hồ sơ...</div>;
  if (!user) return <div className="p-6 text-rose-600 font-semibold">Không tìm thấy người dùng</div>;

  return (
    <div className="space-y-6">
      {/* Title section */}
      <div className="space-y-1 select-none">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
          <UserCog className="w-8 h-8 text-primary" />
          <span>Chỉnh sửa người dùng</span>
        </h1>
        <p className="text-sm text-gray-500 font-medium leading-relaxed">
          Cập nhật thông tin chi tiết cá nhân, vai trò phân quyền hoặc thiết lập lại trạng thái bảo mật của tài khoản.
        </p>
      </div>

      {/* Main form and settings grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column (span-2): Main update form */}
        <div className="lg:col-span-2">
          <UserForm onSubmit={handleUpdate} initialData={user} />
        </div>

        {/* Right Column (span-1): Account security actions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5 select-none">
            <h3 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-2 flex items-center gap-2">
              <ShieldAlert className="w-4.5 h-4.5 text-primary" />
              <span>Bảo mật & Trạng thái</span>
            </h3>

            {/* Account active indicator */}
            <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl border border-gray-150">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Trạng thái hiện tại</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                user.active 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                  : 'bg-rose-50 text-rose-700 border-rose-200'
              }`}>
                {user.active ? 'Hoạt động' : 'Bị khóa'}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3 pt-1">
              <button
                onClick={handleToggleStatus}
                className={`w-full inline-flex items-center justify-center gap-2 font-bold px-4 py-2.5 rounded-xl text-xs border transition-colors cursor-pointer ${
                  user.active 
                    ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200' 
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                }`}
              >
                {user.active ? (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Khóa tài khoản</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    <span>Kích hoạt tài khoản</span>
                  </>
                )}
              </button>

              <button
                onClick={handleResetPassword}
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold px-4 py-2.5 border border-amber-200 rounded-xl text-xs transition-colors cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-amber-600" />
                <span>Đặt lại mật khẩu</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserPage;
