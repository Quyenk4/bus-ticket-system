import React, { useEffect, useState } from 'react';
import { 
  User, 
  Phone, 
  Mail, 
  Lock, 
  Shield, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle,
  Loader,
  Save,
  KeyRound,
  ShieldCheck
} from 'lucide-react';
import customerProfileApi from '../../api/customerProfileApi';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

const getAvatarInitials = (name) => {
  if (!name) return 'U';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

const formatDate = (dateStr) => {
  if (!dateStr) return 'Đang cập nhật';
  return new Date(dateStr).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

const CustomerProfilePage = () => {
  const { updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  // Forms
  const [profileForm, setProfileForm] = useState({
    fullName: '',
    phone: ''
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const response = await customerProfileApi.getMyProfile();
      let profileData = null;
      if (response) {
        if (response.userId) {
          profileData = response;
        } else if (response.data) {
          profileData = response.data.data || response.data;
        }
      }

      if (!profileData) {
        throw new Error('Không thể tải thông tin hồ sơ.');
      }

      setProfile(profileData);
      setProfileForm({
        fullName: profileData.fullName || '',
        phone: profileData.phone || ''
      });
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      toast.error(error?.response?.data?.message || error?.message || 'Lỗi khi tải thông tin hồ sơ.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!profileForm.fullName.trim()) {
      toast.error('Họ và tên không được để trống.');
      return;
    }
    const phoneTrim = profileForm.phone.trim();
    if (phoneTrim && !/^(0|\+84)[35789][0-9]{8}$/.test(phoneTrim)) {
      toast.error('Số điện thoại không hợp lệ. Vui lòng nhập đúng định dạng Việt Nam.');
      return;
    }

    setUpdatingProfile(true);
    try {
      const response = await customerProfileApi.updateMyProfile({
        fullName: profileForm.fullName.trim(),
        phone: phoneTrim
      });

      let updatedData = null;
      if (response) {
        if (response.userId) {
          updatedData = response;
        } else if (response.data) {
          updatedData = response.data.data || response.data;
        }
      }

      if (updatedData) {
        setProfile(updatedData);
        setProfileForm({
          fullName: updatedData.fullName || '',
          phone: updatedData.phone || ''
        });
        updateUser({
          fullName: updatedData.fullName,
          phone: updatedData.phone
        });
      }
      toast.success('Cập nhật hồ sơ thành công.');
    } catch (error) {
      console.error('Profile update failed:', error);
      toast.error(error?.response?.data?.message || error?.message || 'Cập nhật hồ sơ thất bại.');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const currentPassword = passwordForm.currentPassword.trim();
    const newPassword = passwordForm.newPassword.trim();
    const confirmPassword = passwordForm.confirmPassword.trim();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Vui lòng điền đầy đủ tất cả các trường mật khẩu.');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('Mật khẩu mới phải có ít nhất 6 ký tự.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Mật khẩu xác nhận không khớp.');
      return;
    }

    if (currentPassword === newPassword) {
      toast.error('Mật khẩu mới không được trùng với mật khẩu hiện tại.');
      return;
    }

    setChangingPassword(true);
    try {
      await customerProfileApi.changePassword({
        currentPassword,
        newPassword,
        confirmPassword
      });
      toast.success('Đổi mật khẩu thành công.');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      console.error('Password change failed:', error);
      toast.error(error?.response?.data?.message || error?.message || 'Đổi mật khẩu thất bại.');
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <Loader className="w-10 h-10 text-primary animate-spin" />
        <p className="text-gray-500 font-medium">Đang tải thông tin tài khoản...</p>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      
      {/* Page Header */}
      <div className="border-b border-gray-100 pb-6">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Hồ sơ cá nhân</h1>
        <p className="text-gray-500 mt-1.5 text-sm font-medium">Quản lý thông tin tài khoản và bảo mật mật khẩu của bạn</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (4 cols) - Profile Summary & Account Info */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Profile Summary Card */}
          <div className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-sm flex flex-col items-center text-center space-y-5">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 text-primary flex items-center justify-center font-black text-2xl shadow-md border-4 border-white">
              {getAvatarInitials(profile.fullName)}
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-gray-900 leading-tight">{profile.fullName}</h3>
              <p className="text-gray-500 text-xs font-semibold">{profile.email}</p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary-light text-primary border border-primary/20">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Khách hàng thành viên</span>
            </div>
          </div>

          {/* Account Info Card (Readonly details) */}
          <div className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <Shield className="w-5 h-5 text-[#C96B3B]" />
              <h4 className="font-extrabold text-[#0A2E6D] text-sm uppercase tracking-wider">Thông tin tài khoản</h4>
            </div>

            <div className="space-y-4 text-xs font-medium">
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Địa chỉ Email</span>
                <span className="text-gray-800 font-bold block">{profile.email}</span>
                <span className="text-[10px] text-amber-600 font-medium leading-none block">Email không thể thay đổi</span>
              </div>

              <div className="space-y-1 border-t border-gray-50 pt-3">
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Vai trò tài khoản</span>
                <span className="text-gray-800 font-bold block">{profile.roles?.join(', ') || 'CUSTOMER'}</span>
                <span className="text-[10px] text-amber-600 font-medium leading-none block">Vai trò không thể thay đổi</span>
              </div>

              <div className="space-y-1 border-t border-gray-50 pt-3">
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Trạng thái hoạt động</span>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className={`w-2 h-2 rounded-full ${profile.active ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  <span className="text-gray-800 font-bold">{profile.active ? 'Đang hoạt động' : 'Tạm khóa'}</span>
                </div>
              </div>

              <div className="space-y-1 border-t border-gray-50 pt-3">
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Ngày tham gia hệ thống</span>
                <div className="flex items-center gap-1.5 text-gray-800 font-bold mt-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>{formatDate(profile.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (8 cols) - Forms */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Edit Profile Card */}
          <div className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <User className="w-5 h-5 text-[#C96B3B]" />
              <h3 className="text-lg font-extrabold text-[#0A2E6D]">Thay đổi thông tin cơ bản</h3>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold text-slate-600 uppercase tracking-wider">Họ và tên hành khách</span>
                  <span className="relative block">
                    <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      name="fullName"
                      value={profileForm.fullName}
                      onChange={handleProfileChange}
                      required
                      className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10 text-sm"
                      placeholder="Nguyễn Văn A"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-bold text-slate-600 uppercase tracking-wider">Số điện thoại liên lạc</span>
                  <span className="relative block">
                    <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      name="phone"
                      value={profileForm.phone}
                      onChange={handleProfileChange}
                      className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10 text-sm"
                      placeholder="0901234567"
                    />
                  </span>
                </label>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={updatingProfile}
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-extrabold px-6 py-3.5 rounded-2xl transition-all shadow-md gap-2 cursor-pointer text-sm"
                >
                  {updatingProfile ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Lưu thay đổi
                </button>
              </div>
            </form>
          </div>

          {/* Change Password Card */}
          <div className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <KeyRound className="w-5 h-5 text-[#C96B3B]" />
              <h3 className="text-lg font-extrabold text-[#0A2E6D]">Cập nhật mật khẩu bảo mật</h3>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                <label className="block">
                  <span className="mb-2 block text-xs font-bold text-slate-600 uppercase tracking-wider">Mật khẩu hiện tại</span>
                  <span className="relative block">
                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      required
                      className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10 text-sm"
                      placeholder="••••••••"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-bold text-slate-600 uppercase tracking-wider">Mật khẩu mới</span>
                  <span className="relative block">
                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordForm.newPassword}
                      onChange={handlePasswordChange}
                      required
                      className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10 text-sm"
                      placeholder="Tối thiểu 6 ký tự"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-bold text-slate-600 uppercase tracking-wider">Xác nhận mật khẩu mới</span>
                  <span className="relative block">
                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordChange}
                      required
                      className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-bold text-slate-900 outline-none transition focus:border-[#0A2E6D] focus:bg-white focus:ring-4 focus:ring-[#0A2E6D]/10 text-sm"
                      placeholder="Trùng với mật khẩu mới"
                    />
                  </span>
                </label>

              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={changingPassword}
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-extrabold px-6 py-3.5 rounded-2xl transition-all shadow-md gap-2 cursor-pointer text-sm"
                >
                  {changingPassword ? <Loader className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                  Đổi mật khẩu bảo mật
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};

export default CustomerProfilePage;
