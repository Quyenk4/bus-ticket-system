import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

const INITIAL_STATE = {
  code: '',
  fullName: '',
  phone: '',
  email: '',
  dateOfBirth: '',
  gender: 'Nam',
  address: '',
  nationalId: '',
  licenseNumber: '',
  licenseClass: 'B2',
  licenseExpiryDate: '',
  yearsOfExperience: 0
};

const DriverFormModal = ({ isOpen, onClose, onSubmit, driver = null }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = !!driver;

  useEffect(() => {
    if (isOpen) {
      if (driver) {
        setFormData({
          code: driver.code || '',
          fullName: driver.fullName || '',
          phone: driver.phone || '',
          email: driver.email || '',
          dateOfBirth: driver.dateOfBirth || '',
          gender: driver.gender || 'Nam',
          address: driver.address || '',
          nationalId: driver.nationalId || '',
          licenseNumber: driver.licenseNumber || '',
          licenseClass: driver.licenseClass || 'B2',
          licenseExpiryDate: driver.licenseExpiryDate || '',
          yearsOfExperience: driver.yearsOfExperience || 0
        });
      } else {
        setFormData(INITIAL_STATE);
      }
      setErrors({});
    }
  }, [isOpen, driver]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value ? parseInt(value) : 0) : value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.code?.trim()) newErrors.code = 'Mã tài xế là bắt buộc';
    if (!formData.fullName?.trim()) newErrors.fullName = 'Họ và tên là bắt buộc';
    
    // Phone regex ^(0|\+84)[0-9]{9,10}$
    if (!formData.phone?.trim()) {
      newErrors.phone = 'Số điện thoại là bắt buộc';
    } else if (!/^(0|\+84)[0-9]{9,10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }

    if (!formData.email?.trim()) {
      newErrors.email = 'Email là bắt buộc';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!formData.nationalId?.trim()) newErrors.nationalId = 'CCCD/CMND là bắt buộc';
    if (!formData.licenseNumber?.trim()) newErrors.licenseNumber = 'Số GPLX là bắt buộc';
    if (!formData.licenseClass) newErrors.licenseClass = 'Hạng bằng là bắt buộc';
    
    if (!formData.licenseExpiryDate) {
      newErrors.licenseExpiryDate = 'Ngày hết hạn GPLX là bắt buộc';
    } else {
      const expiryDate = new Date(formData.licenseExpiryDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (expiryDate <= today) {
        newErrors.licenseExpiryDate = 'Ngày hết hạn phải trong tương lai';
      }
    }

    if (formData.yearsOfExperience === null || formData.yearsOfExperience === undefined || formData.yearsOfExperience < 0) {
      newErrors.yearsOfExperience = 'Kinh nghiệm phải lớn hơn hoặc bằng 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        code: formData.code.trim(),
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        address: formData.address?.trim(),
        nationalId: formData.nationalId.trim(),
        licenseNumber: formData.licenseNumber.trim()
      };
      
      await onSubmit(payload);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {isEdit ? 'Cập Nhật Tài Xế' : 'Thêm Tài Xế Mới'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Vui lòng điền đầy đủ thông tin bắt buộc có dấu (*)
            </p>
          </div>
          <button 
            onClick={onClose}
            disabled={submitting}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            
            {/* 1. Thông tin tài khoản / Cơ bản */}
            <div>
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4 border-b pb-2">
                Thông Tin Cơ Bản
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mã tài xế <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    disabled={isEdit || submitting}
                    placeholder="VD: DRV-HCM-001"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.code ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    } ${isEdit ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : ''}`}
                  />
                  {errors.code && <p className="text-red-500 text-xs mt-1">{errors.code}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Họ và tên <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="Nguyễn Văn A"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Số điện thoại <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="0901234567"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="email@example.com"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Giới tính
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    disabled={submitting}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  >
                    <option value="Nam">Nam</option>
                    <option value="Nữ">Nữ</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ngày sinh
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    disabled={submitting}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CCCD / CMND <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nationalId"
                    value={formData.nationalId}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="Nhập 12 số CCCD"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.nationalId ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.nationalId && <p className="text-red-500 text-xs mt-1">{errors.nationalId}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Địa chỉ
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="Nhập địa chỉ cư trú"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 2. Thông tin Giấy Phép Lái Xe */}
            <div>
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4 border-b pb-2">
                Giấy Phép Lái Xe
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Số GPLX <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    disabled={submitting}
                    placeholder="Số thẻ bằng lái"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.licenseNumber ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.licenseNumber && <p className="text-red-500 text-xs mt-1">{errors.licenseNumber}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hạng bằng <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="licenseClass"
                    value={formData.licenseClass}
                    onChange={handleChange}
                    disabled={submitting}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  >
                    <option value="B2">Hạng B2</option>
                    <option value="C">Hạng C</option>
                    <option value="D">Hạng D</option>
                    <option value="E">Hạng E</option>
                    <option value="FC">Hạng FC</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ngày hết hạn <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="licenseExpiryDate"
                    value={formData.licenseExpiryDate}
                    onChange={handleChange}
                    disabled={submitting}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.licenseExpiryDate ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.licenseExpiryDate && <p className="text-red-500 text-xs mt-1">{errors.licenseExpiryDate}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Kinh nghiệm (Năm) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="yearsOfExperience"
                    min="0"
                    value={formData.yearsOfExperience}
                    onChange={handleChange}
                    disabled={submitting}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors ${
                      errors.yearsOfExperience ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.yearsOfExperience && <p className="text-red-500 text-xs mt-1">{errors.yearsOfExperience}</p>}
                </div>
              </div>
            </div>

            {/* Error Summary */}
            {Object.keys(errors).length > 0 && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2 text-red-600">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium">
                  Vui lòng kiểm tra lại các trường thông tin không hợp lệ.
                </p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 rounded-b-2xl">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-200 bg-white border border-gray-300 rounded-xl transition-colors disabled:opacity-50"
            >
              Hủy Bỏ
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-xl transition-all shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{isEdit ? 'Lưu Thay Đổi' : 'Thêm Tài Xế'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DriverFormModal;
