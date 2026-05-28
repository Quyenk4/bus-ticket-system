import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, User, Phone, Shield, Lock, ArrowLeft, Save } from 'lucide-react';
import DriverSelector from './DriverSelector';

const UserForm = ({ onSubmit, initialData = {} }) => {
  const isEdit = !!initialData.userId;

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
      fullName: '',
      phone: '',
      role: 'CUSTOMER',
      password: '',
      driverId: null,
    }
  });

  useEffect(() => {
    if (initialData) {
      setValue('email', initialData.email || '');
      setValue('fullName', initialData.fullName || '');
      setValue('phone', initialData.phoneNumber || initialData.phone || '');
      setValue('role', initialData.role || 'CUSTOMER');
      setValue('driverId', initialData.linkedDriverInfo?.driverId || null);
    }
  }, [initialData, setValue]);

  const watchRole = watch('role');

  const submitHandler = async (data) => {
    // If updating, the backend does not require password unless explicitly modified
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-6 max-w-4xl bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm select-none">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        
        {/* LEFT COLUMN: ACCOUNT CREDENTIALS */}
        <div className="space-y-5">
          <h3 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-2">Thông tin tài khoản</h3>
          
          {/* Email Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Địa chỉ Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-4.5 top-3.5" />
              <input
                type="email"
                disabled={isEdit}
                placeholder="example@domain.com"
                {...register('email', { 
                  required: 'Email là bắt buộc',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Địa chỉ email không hợp lệ'
                  }
                })}
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
              />
            </div>
            {errors.email && <p className="text-rose-500 text-xs font-semibold">{errors.email.message}</p>}
          </div>

          {/* Password Input (Only on Create) */}
          {!isEdit && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Mật khẩu ban đầu</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-4.5 top-3.5" />
                <input
                  type="password"
                  placeholder="Mật khẩu ít nhất 6 ký tự"
                  {...register('password', { 
                    required: 'Mật khẩu là bắt buộc',
                    minLength: {
                      value: 6,
                      message: 'Mật khẩu phải có ít nhất 6 ký tự'
                    }
                  })}
                  className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
                />
              </div>
              {errors.password && <p className="text-rose-500 text-xs font-semibold">{errors.password.message}</p>}
            </div>
          )}

          {/* Role Select dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Vai trò quyền hạn</label>
            <div className="relative">
              <Shield className="w-4 h-4 text-gray-400 absolute left-4.5 top-3.5" />
              <select 
                {...register('role')} 
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors appearance-none"
              >
                <option value="ADMIN">ADMIN (Quản trị viên)</option>
                <option value="STAFF">STAFF (Nhân viên phòng vé)</option>
                <option value="DRIVER">DRIVER (Tài xế lái xe)</option>
                <option value="CUSTOMER">CUSTOMER (Khách hàng)</option>
              </select>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PERSONAL INFO */}
        <div className="space-y-5">
          <h3 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-2">Thông tin cá nhân</h3>

          {/* Full Name Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Họ và Tên đầy đủ</label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-4.5 top-3.5" />
              <input
                type="text"
                placeholder="Nhập họ và tên..."
                {...register('fullName', { required: 'Tên đầy đủ là bắt buộc' })}
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
              />
            </div>
            {errors.fullName && <p className="text-rose-500 text-xs font-semibold">{errors.fullName.message}</p>}
          </div>

          {/* Phone Number Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Số điện thoại liên hệ</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-gray-400 absolute left-4.5 top-3.5" />
              <input
                type="text"
                placeholder="Nhập số điện thoại..."
                {...register('phone')}
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Driver Linkage Profile Selector (Only shown if role is DRIVER) */}
          {watchRole === 'DRIVER' && (
            <div className="space-y-1.5 animate-fade-in">
              <label className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">Liên kết hồ sơ tài xế thực tế</label>
              <DriverSelector selectedDriverId={watch('driverId')} onChange={(id) => setValue('driverId', id)} />
              <p className="text-[10px] text-emerald-600 font-medium">Bắt buộc liên kết để tài xế có thể đăng nhập vào cổng Driver Portal quản trị chuyến đi.</p>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER ACTION BUTTONS */}
      <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100 flex-wrap">
        <button 
          type="button" 
          onClick={() => window.history.back()} 
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Hủy / Quay lại</span>
        </button>
        <button 
          type="submit" 
          className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Lưu thông tin</span>
        </button>
      </div>
    </form>
  );
};

export default UserForm;
