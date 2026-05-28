import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const BusFormModal = ({ isOpen, onClose, onSubmit, bus = null }) => {
  const isEdit = !!bus;
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    licensePlate: '',
    busType: 'SEAT_45'
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (bus) {
      setFormData({
        code: bus.code || '',
        name: bus.name || '',
        licensePlate: bus.licensePlate || '',
        busType: bus.busType || 'SEAT_45'
      });
    } else {
      setFormData({
        code: '',
        name: '',
        licensePlate: '',
        busType: 'SEAT_45'
      });
    }
    setErrors({});
  }, [bus, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    
    const codeTrimmed = formData.code.trim();
    if (!codeTrimmed) {
      newErrors.code = 'Mã xe là bắt buộc';
    } else {
      const codeRegex = /^[A-Z0-9-]+$/i;
      if (!codeRegex.test(codeTrimmed)) {
        newErrors.code = 'Mã xe chỉ gồm chữ cái, chữ số và dấu gạch ngang (-)';
      }
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Tên xe là bắt buộc';
    }

    if (!formData.licensePlate.trim()) {
      newErrors.licensePlate = 'Biển số là bắt buộc';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Automatically uppercase code and license plates
    let updatedValue = value;
    if (name === 'code' || name === 'licensePlate') {
      updatedValue = value.toUpperCase();
    }
    
    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue
    }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        code: formData.code.trim().toUpperCase(),
        name: formData.name.trim(),
        licensePlate: formData.licensePlate.trim().toUpperCase(),
        busType: formData.busType
      };

      await onSubmit(payload);
    } catch (err) {

      setErrors({ submit: err.response?.data?.message || err.message || 'Có lỗi xảy ra, vui lòng thử lại.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={!submitting ? onClose : undefined}
      ></div>

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl border border-gray-100 transform transition-all animate-scale-up">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              {isEdit ? 'Cập Nhật Thông Tin Xe' : 'Thêm Xe Mới'}
            </h3>
            <button 
              onClick={onClose} 
              disabled={submitting}
              className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="space-y-4">
            {errors.submit && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm font-medium">
                {errors.submit}
              </div>
            )}

            <div className="grid grid-cols-3 gap-4">
              {/* Code */}
              <div className="col-span-1">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Mã Xe <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  disabled={isEdit || submitting}
                  placeholder="BUS-01"
                  className={`w-full rounded-lg border px-3 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.code ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  } ${isEdit ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : ''}`}
                />
                {errors.code && <p className="mt-1 text-xs text-red-500 font-medium">{errors.code}</p>}
              </div>

              {/* Name */}
              <div className="col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Tên Xe <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={submitting}
                  placeholder="Phương Trang 01"
                  className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name}</p>}
              </div>
            </div>

            {/* Biển số & Loại xe */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Biển Số <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="licensePlate"
                  value={formData.licensePlate}
                  onChange={handleChange}
                  disabled={submitting}
                  placeholder="51B-123.45"
                  className={`w-full rounded-lg border px-3 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.licensePlate ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.licensePlate && <p className="mt-1 text-xs text-red-500 font-medium">{errors.licensePlate}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Loại Xe <span className="text-red-500">*</span>
                </label>
                <select
                  name="busType"
                  value={formData.busType}
                  onChange={handleChange}
                  disabled={isEdit || submitting}
                  className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.busType ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  } ${isEdit ? 'bg-gray-50 text-gray-500 cursor-not-allowed pointer-events-none' : 'bg-white'}`}
                >
                  <option value="SEAT_16">Xe Ghế Ngồi 16 Chỗ</option>
                  <option value="SEAT_29">Xe Ghế Ngồi 29 Chỗ</option>
                  <option value="SEAT_45">Xe Ghế Ngồi 45 Chỗ</option>
                  <option value="SLEEPER_34">Xe Giường Nằm 34 Chỗ</option>
                  <option value="SLEEPER_40">Xe Giường Nằm 40 Chỗ</option>
                  <option value="VIP_22">Xe VIP 22 Chỗ</option>
                </select>
                {errors.busType && <p className="mt-1 text-xs text-red-500 font-medium">{errors.busType}</p>}
              </div>
            </div>



            {isEdit && (
              <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg text-sm mt-2">
                <span className="font-semibold block mb-1">Lưu ý khi cập nhật:</span> 
                Mã xe và Loại xe không thể thay đổi sau khi tạo để đảm bảo cấu trúc sơ đồ ghế đã được thiết lập.
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4 mt-6">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-semibold shadow-md transition-colors flex items-center justify-center min-w-[80px]"
              >
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  'Lưu lại'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BusFormModal;
