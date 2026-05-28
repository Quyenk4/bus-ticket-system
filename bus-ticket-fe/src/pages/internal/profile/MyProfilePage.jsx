import React, { useState, useEffect, useRef } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  CalendarDays, 
  ShieldCheck, 
  Briefcase, 
  IdCard, 
  KeyRound, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import myProfileApi from '../../../api/myProfileApi';
import ChangePasswordModal from './components/ChangePasswordModal';
import toast from 'react-hot-toast';

const MyProfilePage = () => {
  const { user: authUser, updateUser } = useAuth();
  
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Modal State
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const fetchPromise = useRef(null);

  // Fetch profile ONCE on mount
  useEffect(() => {
    let active = true;
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!fetchPromise.current) {
          fetchPromise.current = myProfileApi.getMyProfile();
        }
        const response = await fetchPromise.current;
        if (active) {
          setProfile(response);
          setFormData({
            fullName: response.fullName || '',
            phone: response.phone || ''
          });
        }
      } catch (err) {

        if (active) {
          setError(err.response?.data?.message || err.message || 'Tải thông tin hồ sơ thất bại.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProfile();
    return () => {
      active = false;
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Immediate inline validation for VN Phone Number
    if (name === 'phone') {
      const trimmed = value.trim();
      const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
      if (trimmed && !phoneRegex.test(trimmed)) {
        setFormErrors(prev => ({
          ...prev,
          phone: 'Số điện thoại không hợp lệ (9-10 chữ số, bắt đầu bằng 0 hoặc +84)'
        }));
      } else {
        setFormErrors(prev => ({
          ...prev,
          phone: ''
        }));
      }
    }

    if (name === 'fullName') {
      if (!value.trim()) {
        setFormErrors(prev => ({
          ...prev,
          fullName: 'Họ và tên không được để trống'
        }));
      } else if (value.trim().length > 100) {
        setFormErrors(prev => ({
          ...prev,
          fullName: 'Họ và tên không được vượt quá 100 ký tự'
        }));
      } else {
        setFormErrors(prev => ({
          ...prev,
          fullName: ''
        }));
      }
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    
    // Check validation
    if (!formData.fullName.trim()) {
      setFormErrors(prev => ({ ...prev, fullName: 'Họ và tên không được để trống' }));
      return;
    }
    
    const trimmedPhone = formData.phone.trim();
    if (trimmedPhone) {
      const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
      if (!phoneRegex.test(trimmedPhone)) {
        setFormErrors(prev => ({
          ...prev,
          phone: 'Số điện thoại không hợp lệ (9-10 chữ số, bắt đầu bằng 0 hoặc +84)'
        }));
        toast.error('Vui lòng sửa các lỗi nhập liệu trước khi lưu.');
        return;
      }
    }

    if (formErrors.phone || formErrors.fullName) {
      toast.error('Vui lòng sửa các lỗi nhập liệu trước khi lưu.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim() || null
      };

      const response = await myProfileApi.updateMyProfile(payload);
      
      // Update local profile state
      setProfile(response);
      
      // Sync with global AuthContext immediately so header name updates without refresh
      updateUser({
        fullName: response.fullName,
        phone: response.phone
      });

      toast.success('Cập nhật hồ sơ cá nhân thành công!');
    } catch (err) {

      toast.error(err.response?.data?.message || err.message || 'Cập nhật thất bại. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  };

  const getProfileTypeLabel = (type) => {
    switch (type) {
      case 'ADMIN': return 'Quản trị viên';
      case 'STAFF': return 'Nhân viên';
      case 'DRIVER': return 'Tài xế';
      case 'CUSTOMER': return 'Khách hàng';
      default: return type || 'Thành viên';
    }
  };

  const getRoleBadgeStyle = (role) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'STAFF':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'DRIVER':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'CUSTOMER':
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const retryFetch = () => {
    setLoading(true);
    setError(null);
    fetchPromise.current = myProfileApi.getMyProfile();
    fetchPromise.current
      .then(response => {
        setProfile(response);
        setFormData({
          fullName: response.fullName || '',
          phone: response.phone || ''
        });
        setError(null);
      })
      .catch(err => {
        setError(err.response?.data?.message || err.message || 'Tải thông tin hồ sơ thất bại.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Loading skeleton block to prevent blank flickers
  if (loading) {
    return (
      <div className="space-y-6 select-none animate-pulse">
        {/* Header Skeleton */}
        <div className="bg-white p-6 rounded-2xl border border-gray-250 flex items-center gap-4">
          <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
          <div className="space-y-2 flex-1">
            <div className="h-5 bg-gray-200 rounded w-1/4"></div>
            <div className="h-3 bg-gray-200 rounded w-1/6"></div>
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-250 lg:col-span-2 space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/5 mb-6"></div>
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-12"></div>
                  <div className="h-10 bg-gray-200 rounded-xl w-full"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-250 h-48"></div>
            <div className="bg-white p-6 rounded-2xl border border-gray-250 h-32"></div>
          </div>
        </div>
      </div>
    );
  }

  // Safe error recovery boundary, does not crash layout
  if (error || !profile) {
    return (
      <div className="bg-white rounded-2xl border border-rose-200 shadow-sm p-12 text-center flex flex-col items-center justify-center select-none">
        <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mb-4 text-rose-500 shadow-inner">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-base font-black text-gray-800 mb-1">Không thể tải thông tin tài khoản</h3>
        <p className="text-xs text-gray-500 font-semibold max-w-sm leading-relaxed mt-1">
          {error || 'Có lỗi mạng xảy ra khi tải dữ liệu từ máy chủ.'}
        </p>
        <button
          onClick={retryFetch}
          className="mt-6 px-5 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Thử lại ngay</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 select-none max-w-full overflow-hidden">
      
      {/* 1. Header / Identity Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-4">
        {/* Initials Circle */}
        <div className="w-16 h-16 bg-gradient-to-tr from-primary to-primary-light text-white rounded-full flex items-center justify-center text-xl font-black shadow-md shrink-0">
          {getInitials(profile.fullName)}
        </div>
        
        <div className="min-w-0 text-center sm:text-left flex-1 space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-wrap justify-center sm:justify-start">
            <h1 className="text-lg sm:text-xl font-black text-gray-900 truncate">{profile.fullName}</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-black bg-primary/10 text-primary border border-primary/20 uppercase tracking-wider w-max mx-auto sm:mx-0">
              {getProfileTypeLabel(profile.profileType)}
            </span>
          </div>

          <p className="text-xs font-semibold text-gray-400 font-mono">{profile.email}</p>
          
          {/* Role Badges with wrapping support */}
          <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start pt-1 select-none">
            {profile.roles?.map((role, idx) => (
              <span 
                key={idx} 
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-wider ${getRoleBadgeStyle(role)}`}
              >
                {role === 'ADMIN' ? 'Quản trị' : role === 'STAFF' ? 'Nhân viên' : role === 'DRIVER' ? 'Tài xế' : 'Khách hàng'}
              </span>
            ))}
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${profile.active ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
              {profile.active ? 'Đang hoạt động' : 'Tạm khóa'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 2. Account Information Form (Lefthand Column) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-250 shadow-sm lg:col-span-2 space-y-6">
          <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3 select-none">
            <User className="w-4 h-4 text-primary" />
            <span>Thông Tin Tài Khoản</span>
          </h2>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            
            {/* Email (ReadOnly Field Visualization) */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Email Đăng Nhập</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                <input 
                  type="email" 
                  value={profile.email} 
                  readOnly 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-400 font-semibold rounded-xl pl-9 pr-4 py-2.5 text-sm cursor-not-allowed select-none focus:outline-none"
                  title="Không thể thay đổi email hệ thống"
                />
              </div>
            </div>

            {/* FullName (Editable) */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Họ Và Tên *</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                <input 
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full bg-white border text-gray-900 rounded-xl pl-9 pr-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    formErrors.fullName ? 'border-rose-300 focus:border-rose-500' : 'border-gray-300 focus:border-primary'
                  }`}
                  placeholder="Nhập họ và tên..."
                />
              </div>
              {formErrors.fullName && (
                <p className="text-[10px] text-rose-600 font-semibold">{formErrors.fullName}</p>
              )}
            </div>

            {/* Phone (Editable) */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Số Điện Thoại</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                <input 
                  type="text" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full bg-white border text-gray-900 rounded-xl pl-9 pr-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    formErrors.phone ? 'border-rose-300 focus:border-rose-500' : 'border-gray-300 focus:border-primary'
                  }`}
                  placeholder="Ví dụ: 0909999888..."
                />
              </div>
              {formErrors.phone && (
                <p className="text-[10px] text-rose-600 font-semibold">{formErrors.phone}</p>
              )}
            </div>

            {/* Roles & ProfileType (ReadOnly) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Nhóm Quyền Hạn</label>
                <input 
                  type="text" 
                  value={profile.roles?.join(', ')} 
                  readOnly 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-400 font-semibold rounded-xl px-4 py-2.5 text-sm cursor-not-allowed select-none focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Loại Hồ Sơ</label>
                <input 
                  type="text" 
                  value={getProfileTypeLabel(profile.profileType)} 
                  readOnly 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-400 font-semibold rounded-xl px-4 py-2.5 text-sm cursor-not-allowed select-none focus:outline-none"
                />
              </div>
            </div>

            {/* Time stamps (ReadOnly) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-50">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Ngày Tạo Tài Khoản</label>
                <input 
                  type="text" 
                  value={profile.createdAt ? new Date(profile.createdAt).toLocaleString('vi-VN') : '—'} 
                  readOnly 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-400 font-semibold rounded-xl px-4 py-2.5 text-sm cursor-not-allowed select-none focus:outline-none font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Cập Nhật Lần Cuối</label>
                <input 
                  type="text" 
                  value={profile.updatedAt ? new Date(profile.updatedAt).toLocaleString('vi-VN') : '—'} 
                  readOnly 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-400 font-semibold rounded-xl px-4 py-2.5 text-sm cursor-not-allowed select-none focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                {saving && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                <span>Cập Nhật Thông Tin</span>
              </button>
            </div>

          </form>
        </div>

        {/* 3. Linked Profile & Change Password (Righthand Sidebar) */}
        <div className="space-y-6">
          
          {/* Linked business profile summary card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-250 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
              <Briefcase className="w-4 h-4 text-primary" />
              <span>Hồ Sơ Nghiệp Vụ</span>
            </h2>

            {profile.profileType === 'STAFF' && profile.staffProfile ? (
              <div className="space-y-3 text-xs font-semibold text-gray-600">
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Mã nhân viên</span>
                  <span className="font-bold text-primary font-mono">{profile.staffProfile.staffCode || '—'}</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Vị trí</span>
                  <span className="font-bold text-gray-800">{profile.staffProfile.positionLabel || '—'}</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">SĐT nghiệp vụ</span>
                  <span className="font-bold text-gray-800">{profile.staffProfile.phone || '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Trạng thái</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${
                    profile.staffProfile.active 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                      : 'bg-rose-50 text-rose-700 border-rose-100'
                  }`}>
                    {profile.staffProfile.active ? 'Đang làm việc' : 'Tạm khóa'}
                  </span>
                </div>
              </div>
            ) : profile.profileType === 'DRIVER' && profile.driverProfile ? (
              <div className="space-y-3 text-xs font-semibold text-gray-600">
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Mã tài xế</span>
                  <span className="font-bold text-primary font-mono">{profile.driverProfile.code || '—'}</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Số bằng lái GPLX</span>
                  <span className="font-bold text-gray-800 font-mono">{profile.driverProfile.licenseNumber || '—'}</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Hạng bằng</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black bg-purple-100 text-purple-800 border border-purple-200">
                    {profile.driverProfile.licenseClass || '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Nhận chuyến</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${
                    profile.driverProfile.available 
                      ? 'bg-blue-50 text-blue-700 border-blue-100' 
                      : 'bg-orange-50 text-orange-700 border-orange-100'
                  }`}>
                    {profile.driverProfile.available ? 'Sẵn sàng' : 'Bận'}
                  </span>
                </div>
              </div>
            ) : (
              // Clean Empty Card State (No empty broken sections)
              <div className="text-center py-6 px-4 bg-gray-50 rounded-xl space-y-1.5">
                <IdCard className="w-8 h-8 text-gray-350 mx-auto" />
                <p className="text-xs font-bold text-gray-850">Chưa có hồ sơ nghiệp vụ liên kết</p>
                <p className="text-[10px] text-gray-450 leading-relaxed font-semibold">
                  Tài khoản vai trò này không sử dụng hồ sơ nghiệp vụ bổ trợ.
                </p>
              </div>
            )}
          </div>

          {/* Change Password quick card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-250 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
              <KeyRound className="w-4 h-4 text-primary" />
              <span>Bảo Mật Tài Khoản</span>
            </h2>
            <p className="text-[11px] font-semibold text-gray-450 leading-relaxed">
              Bạn nên thay đổi mật khẩu định kỳ 3 tháng một lần để bảo vệ tài khoản một cách an toàn.
            </p>
            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl text-xs font-bold transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Đổi mật khẩu đăng nhập</span>
            </button>
          </div>

        </div>

      </div>

      {/* Change Password Modal */}
      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
      />

    </div>
  );
};

export default MyProfilePage;
