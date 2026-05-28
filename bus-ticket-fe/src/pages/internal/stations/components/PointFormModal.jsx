import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import MapLocationFields from '../../../../components/map/MapLocationFields';

const PointFormModal = ({ isOpen, onClose, onSubmit, point = null, type = 'pickup' }) => {
  const isEdit = !!point;
  const typeLabel = type === 'pickup' ? 'Điểm Đón' : 'Điểm Trả';
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    latitude: '',
    longitude: '',
    displayOrder: '0'
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (point) {
      setFormData({
        name: point.name || '',
        address: point.address || '',
        latitude: point.latitude !== null && point.latitude !== undefined ? point.latitude.toString() : '',
        longitude: point.longitude !== null && point.longitude !== undefined ? point.longitude.toString() : '',
        displayOrder: point.displayOrder !== undefined ? point.displayOrder.toString() : '0'
      });
    } else {
      setFormData({
        name: '',
        address: '',
        latitude: '',
        longitude: '',
        displayOrder: '0'
      });
    }
    setErrors({});
  }, [point, isOpen, type]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Tên điểm dừng là bắt buộc';
    if (!formData.address.trim()) newErrors.address = 'Địa chỉ là bắt buộc';
    
    const displayOrderNum = parseInt(formData.displayOrder);
    if (!formData.displayOrder.trim() || isNaN(displayOrderNum) || displayOrderNum < 0) {
      newErrors.displayOrder = 'Thứ tự hiển thị phải là số nguyên lớn hơn hoặc bằng 0';
    }

    const latStr = formData.latitude.trim();
    const lngStr = formData.longitude.trim();

    if (latStr || lngStr) {
      if (!latStr) {
        newErrors.latitude = 'Vĩ độ là bắt buộc khi đã nhập Kinh độ';
      } else {
        const latNum = Number(latStr);
        if (isNaN(latNum)) {
          newErrors.latitude = 'Vĩ độ phải là một số hợp lệ';
        } else if (latNum < -90 || latNum > 90) {
          newErrors.latitude = 'Vĩ độ phải nằm trong khoảng [-90; 90]';
        }
      }

      if (!lngStr) {
        newErrors.longitude = 'Kinh độ là bắt buộc khi đã nhập Vĩ độ';
      } else {
        const lngNum = Number(lngStr);
        if (isNaN(lngNum)) {
          newErrors.longitude = 'Kinh độ phải là một số hợp lệ';
        } else if (lngNum < -180 || lngNum > 180) {
          newErrors.longitude = 'Kinh độ phải nằm trong khoảng [-180; 180]';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const dataToSubmit = {
        ...formData,
        displayOrder: parseInt(formData.displayOrder),
        latitude: formData.latitude.trim() ? parseFloat(formData.latitude) : null,
        longitude: formData.longitude.trim() ? parseFloat(formData.longitude) : null
      };
      await onSubmit(dataToSubmit);
      onClose();
    } catch (err) {

      setErrors({ submit: err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl border border-gray-100 transform transition-all animate-scale-up">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              {isEdit ? `Cập Nhật ${typeLabel}` : `Thêm Mới ${typeLabel}`}
            </h3>
            <button onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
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

            {/* Name */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                Tên {typeLabel} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={type === 'pickup' ? 'Cổng số 1 - BXMĐ' : 'Văn phòng quận 1'}
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              />
              {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name}</p>}
            </div>

            {/* Address & Coordinates via MapLocationFields */}
            <MapLocationFields
              address={formData.address}
              latitude={formData.latitude}
              longitude={formData.longitude}
              onChange={(name, value) => {
                setFormData((prev) => ({ ...prev, [name]: value }));
                if (errors[name]) {
                  setErrors((prev) => ({ ...prev, [name]: '' }));
                }
              }}
              errors={errors}
              disabled={submitting}
            />

            {/* Display Order */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                Thứ Tự Hiển Thị <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="displayOrder"
                value={formData.displayOrder}
                onChange={handleChange}
                min="0"
                placeholder="0"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.displayOrder ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              />
              {errors.displayOrder && <p className="mt-1 text-xs text-red-500 font-medium">{errors.displayOrder}</p>}
            </div>



            {/* Actions */}
            <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4 mt-6">
              <button
                type="button"
                onClick={onClose}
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

export default PointFormModal;
