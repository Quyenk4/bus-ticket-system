import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const StaffProfileFormModal = ({ isOpen, onClose, onSubmit, staff = null }) => {
  const isEdit = !!staff;
  
  const [formData, setFormData] = useState({
    staffCode: '',
    fullName: '',
    phone: '',
    email: '',
    position: 'TICKET_SELLER',
    active: true
  });
  
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (staff) {
      setFormData({
        staffCode: staff.staffCode || '',
        fullName: staff.fullName || '',
        phone: staff.phone || '',
        email: staff.email || '',
        position: staff.position || 'TICKET_SELLER',
        active: staff.active ?? true
      });
    } else {
      setFormData({
        staffCode: '',
        fullName: '',
        phone: '',
        email: '',
        position: 'TICKET_SELLER',
        active: true
      });
    }
    setErrors({});
  }, [staff, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let finalValue = type === 'checkbox' ? checked : value;
    
    // Auto-uppercase staffCode
    if (name === 'staffCode') {
      finalValue = finalValue.toUpperCase();
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: finalValue
    }));
    
    // Clear validation error when editing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Họ và tên nhân viên không được để trống';
    } else if (formData.fullName.length > 100) {
      newErrors.fullName = 'Họ và tên không được dài quá 100 ký tự';
    }
    
    const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Số điện thoại không được để trống';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Số điện thoại không hợp lệ (9-10 chữ số, bắt đầu bằng 0 hoặc +84)';
    }
    
    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Định dạng email không hợp lệ';
      }
    }
    
    if (formData.staffCode.trim()) {
      const codeRegex = /^STF-[A-Z0-9-]+$/;
      if (!codeRegex.test(formData.staffCode)) {
        newErrors.staffCode = 'Mã nhân viên phải bắt đầu bằng STF-, chỉ gồm chữ in hoa, số và gạch ngang';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const dataToSubmit = {
        ...formData,
        // Convert empty string coordinates or codes to null to keep backend clean
        staffCode: formData.staffCode.trim() || null,
        email: formData.email.trim() || null
      };
      
      await onSubmit(dataToSubmit);
      onClose();
    } catch (err) {

      // Backend error mapping
      if (err.response?.data?.message || err.message) {
        const errMsg = err.response?.data?.message || err.message;
        if (errMsg.includes('Mã nhân viên đã tồn tại') || errMsg.includes('STAFF_CODE_ALREADY_EXISTS')) {
          setErrors(prev => ({ ...prev, staffCode: 'Mã nhân viên này đã tồn tại trong hệ thống' }));
        } else if (errMsg.includes('Số điện thoại') || errMsg.includes('STAFF_PHONE_ALREADY_EXISTS')) {
          setErrors(prev => ({ ...prev, phone: 'Số điện thoại này đã được sử dụng bởi nhân viên khác' }));
        } else {
          setErrors(prev => ({ ...prev, global: errMsg }));
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/50 select-none">
      <div className="bg-white rounded-2xl max-w-lg w-full border border-gray-200 shadow-xl overflow-hidden animate-fade-in relative z-50">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-base font-bold text-gray-800">
            {isEdit ? 'Chỉnh Sửa Hồ Sơ Nhân Viên' : 'Thêm Mới Hồ Sơ Nhân Viên'}
          </h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {errors.global && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-2.5 rounded-xl">
              {errors.global}
            </div>
          )}

          {/* Staff Code */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Mã Nhân Viên</label>
            <input 
              type="text" 
              name="staffCode"
              value={formData.staffCode}
              onChange={handleChange}
              placeholder="STF-0001"
              disabled={isEdit}
              className={`w-full border rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.staffCode ? 'border-rose-300 focus:border-rose-500' : 'border-gray-300 focus:border-primary'
              } ${isEdit ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-900'}`}
            />
            {errors.staffCode ? (
              <p className="text-[11px] text-rose-600 font-semibold">{errors.staffCode}</p>
            ) : (
              <p className="text-[10px] text-gray-400">
                {isEdit ? 'Không thể chỉnh sửa mã định danh nhân viên.' : 'Để trống để hệ thống tự động sinh mã dạng STF-0001.'}
              </p>
            )}
          </div>

          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Họ Và Tên *</label>
            <input 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Nhập họ và tên đầy đủ..."
              className={`w-full border bg-white text-gray-900 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.fullName ? 'border-rose-300 focus:border-rose-500' : 'border-gray-300 focus:border-primary'
              }`}
            />
            {errors.fullName && (
              <p className="text-[11px] text-rose-600 font-semibold">{errors.fullName}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Số Điện Thoại *</label>
            <input 
              type="text" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Ví dụ: 0909999888..."
              className={`w-full border bg-white text-gray-900 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.phone ? 'border-rose-300 focus:border-rose-500' : 'border-gray-300 focus:border-primary'
              }`}
            />
            {errors.phone && (
              <p className="text-[11px] text-rose-600 font-semibold">{errors.phone}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Email Liên Hệ</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="staff@test.com"
              className={`w-full border bg-white text-gray-900 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.email ? 'border-rose-300 focus:border-rose-500' : 'border-gray-300 focus:border-primary'
              }`}
            />
            {errors.email ? (
              <p className="text-[11px] text-rose-600 font-semibold">{errors.email}</p>
            ) : (
              <p className="text-[10px] text-gray-400">
                Email này sẽ tự động được ghi đè và đồng bộ theo email tài khoản nếu thực hiện liên kết.
              </p>
            )}
          </div>

          {/* Position */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Vị Trí Công Việc *</label>
            <select
              name="position"
              value={formData.position}
              onChange={handleChange}
              className="w-full border border-gray-300 bg-white text-gray-900 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="TICKET_SELLER">Nhân viên bán vé</option>
              <option value="OPERATOR">Nhân viên điều hành</option>
              <option value="CHECKIN_STAFF">Nhân viên soát vé</option>
              <option value="MANAGER">Quản lý</option>
            </select>
          </div>

          {/* Active Status toggler */}
          <div className="flex items-center gap-2 pt-2">
            <input 
              type="checkbox" 
              id="active"
              name="active"
              checked={formData.active}
              onChange={handleChange}
              className="w-4 h-4 rounded text-primary focus:ring-primary/50 border-gray-300"
            />
            <label htmlFor="active" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">
              Trạng thái hoạt động (Kích hoạt ngay)
            </label>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-bold transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold shadow-md transition-colors flex items-center gap-1.5"
            >
              {submitting && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
              {isEdit ? 'Lưu Thay Đổi' : 'Thêm Nhân Viên'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default StaffProfileFormModal;
