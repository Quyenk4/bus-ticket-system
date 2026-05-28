import React, { useState, useEffect } from 'react';
import { X, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import myProfileApi from '../../../../api/myProfileApi';

const ChangePasswordModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Clear password state IMMEDIATELY on close for security
  const handleClose = () => {
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setShowCurrent(false);
    setShowNew(false);
    setShowConfirm(false);
    setError('');
    setSuccess('');
    onClose();
  };

  // Ensure password fields are wiped if the modal is not open
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
      setError('');
      setSuccess('');
    }
  }, [isOpen]);

  // Capture ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const validate = () => {
    const current = formData.currentPassword.trim();
    const newPass = formData.newPassword.trim();
    const confirm = formData.confirmPassword.trim();

    if (!current || !newPass || !confirm) {
      setError('Vui lòng điền đầy đủ tất cả các trường mật khẩu.');
      return false;
    }
    if (newPass.length < 6) {
      setError('Mật khẩu mới phải có ít nhất 6 ký tự.');
      return false;
    }
    if (newPass.length > 72) {
      setError('Mật khẩu mới không được vượt quá 72 ký tự.');
      return false;
    }
    if (newPass === current) {
      setError('Mật khẩu mới không được trùng mật khẩu hiện tại.');
      return false;
    }
    if (newPass !== confirm) {
      setError('Mật khẩu xác nhận không khớp.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await myProfileApi.changePassword({
        currentPassword: formData.currentPassword.trim(),
        newPassword: formData.newPassword.trim(),
        confirmPassword: formData.confirmPassword.trim()
      });

      setSuccess('Đổi mật khẩu thành công!');
      // Auto close after 1.5s
      setTimeout(() => {
        handleClose();
      }, 1500);
    } catch (err) {

      // Map backend error codes to user-friendly Vietnamese messages
      const errMsg = err.response?.data?.message || err.message || '';
      
      if (errMsg.includes('CURRENT_PASSWORD_INVALID') || err.message?.includes('Mật khẩu hiện tại không đúng')) {
        setError('Mật khẩu hiện tại không đúng.');
      } else if (errMsg.includes('NEW_PASSWORD_CONFIRM_MISMATCH') || err.message?.includes('Mật khẩu xác nhận không khớp')) {
        setError('Mật khẩu xác nhận không khớp.');
      } else if (errMsg.includes('NEW_PASSWORD_SAME_AS_OLD') || err.message?.includes('Mật khẩu mới không được trùng')) {
        setError('Mật khẩu mới không được trùng mật khẩu hiện tại.');
      } else if (errMsg.includes('MY_PROFILE_NOT_FOUND')) {
        setError('Không tìm thấy thông tin tài khoản hiện tại.');
      } else if (errMsg.includes('INVALID_PROFILE_UPDATE')) {
        setError('Thông tin cập nhật mật khẩu không hợp lệ.');
      } else {
        setError(err.message || 'Thao tác thất bại. Vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/50 select-none">
      <div className="bg-white rounded-2xl max-w-md w-full border border-gray-200 shadow-xl overflow-hidden animate-fade-in relative z-50">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span>Thay Đổi Mật Khẩu</span>
          </h3>
          <button 
            onClick={handleClose}
            aria-label="Đóng cửa sổ"
            className="p-1 rounded-lg hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-2.5 rounded-xl">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-4 py-2.5 rounded-xl">
              {success}
            </div>
          )}

          {/* Current Password */}
          <div className="space-y-1 relative">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Mật Khẩu Hiện Tại *</label>
            <div className="relative">
              <input 
                type={showCurrent ? "text" : "password"} 
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                autoComplete="current-password"
                autoFocus
                placeholder="Nhập mật khẩu hiện tại..."
                className="w-full border border-gray-300 bg-white text-gray-900 rounded-xl pl-4 pr-10 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                aria-label={showCurrent ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-3 text-gray-450 hover:text-gray-700 focus:outline-none"
              >
                {showCurrent ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div className="space-y-1 relative">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Mật Khẩu Mới *</label>
            <div className="relative">
              <input 
                type={showNew ? "text" : "password"} 
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                autoComplete="new-password"
                placeholder="Tối thiểu 6 ký tự..."
                className="w-full border border-gray-300 bg-white text-gray-900 rounded-xl pl-4 pr-10 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                aria-label={showNew ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-3 text-gray-450 hover:text-gray-700 focus:outline-none"
              >
                {showNew ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
            <p className="text-[10px] text-gray-400">Độ dài từ 6 - 72 ký tự, không được trùng mật khẩu cũ.</p>
          </div>

          {/* Confirm Password */}
          <div className="space-y-1 relative">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Xác Nhận Mật Khẩu Mới *</label>
            <div className="relative">
              <input 
                type={showConfirm ? "text" : "password"} 
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                placeholder="Nhập lại mật khẩu mới..."
                className="w-full border border-gray-300 bg-white text-gray-900 rounded-xl pl-4 pr-10 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label={showConfirm ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-3 text-gray-450 hover:text-gray-700 focus:outline-none"
              >
                {showConfirm ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="px-5 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-bold transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold shadow-md transition-colors flex items-center gap-1.5"
            >
              {loading && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
              <span>Xác Nhận Đổi</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
