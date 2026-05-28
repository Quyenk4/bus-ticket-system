import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import MapLocationFields from '../../../../components/map/MapLocationFields';

const StationFormModal = ({ isOpen, onClose, onSubmit, station = null }) => {
  const isEdit = !!station;
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    address: '',
    province: '',
    latitude: '',
    longitude: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (station) {
      setFormData({
        code: station.code || '',
        name: station.name || '',
        address: station.address || '',
        province: station.province || '',
        latitude: station.latitude !== null && station.latitude !== undefined ? station.latitude.toString() : '',
        longitude: station.longitude !== null && station.longitude !== undefined ? station.longitude.toString() : ''
      });
    } else {
      setFormData({
        code: '',
        name: '',
        address: '',
        province: '',
        latitude: '',
        longitude: ''
      });
    }
    setErrors({});
  }, [station, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.code.trim()) newErrors.code = 'Mã bến xe là bắt buộc';
    if (!formData.name.trim()) newErrors.name = 'Tên bến xe là bắt buộc';
    if (!formData.address.trim()) newErrors.address = 'Địa chỉ là bắt buộc';
    if (!formData.province.trim()) newErrors.province = 'Tỉnh / Thành là bắt buộc';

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
        code: formData.code.toUpperCase().trim(),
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
              {isEdit ? 'Cập Nhật Bến Xe' : 'Thêm Mới Bến Xe'}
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

            <div className="grid grid-cols-3 gap-4">
              {/* Code */}
              <div className="col-span-1">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Mã Bến Xe <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  disabled={isEdit} // Do not allow editing station code once created
                  placeholder="BXMĐ"
                  className={`w-full rounded-lg border px-3 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.code ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  } ${isEdit ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : ''}`}
                />
                {errors.code && <p className="mt-1 text-xs text-red-500 font-medium">{errors.code}</p>}
              </div>

              {/* Name */}
              <div className="col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Tên Bến Xe <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Bến Xe Miền Đông mới"
                  className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name}</p>}
              </div>
            </div>

            {/* Province */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                Tỉnh / Thành Phố <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="province"
                value={formData.province}
                onChange={handleChange}
                placeholder="TP. Hồ Chí Minh"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.province ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              />
              {errors.province && <p className="mt-1 text-xs text-red-500 font-medium">{errors.province}</p>}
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

export default StationFormModal;
