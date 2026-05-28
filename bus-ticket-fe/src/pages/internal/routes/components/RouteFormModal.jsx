import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import stationApi from '../../../../api/stationApi';

const RouteFormModal = ({ isOpen, onClose, onSubmit, route = null }) => {
  const isEdit = !!route;
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    departureStationId: '',
    arrivalStationId: '',
    distanceKm: '',
    estimatedDurationMinutes: ''
  });

  const [stations, setStations] = useState([]);
  const [fetchingStations, setFetchingStations] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Fetch active stations when modal opens
  useEffect(() => {
    const fetchActiveStations = async () => {
      setFetchingStations(true);
      try {
        const response = await stationApi.getAllStations({ page: 0, size: 1000, active: true });
        if (response && Array.isArray(response.content)) {
          setStations(response.content);
        }
      } catch (err) {

      } finally {
        setFetchingStations(false);
      }
    };

    if (isOpen) {
      fetchActiveStations();
    }
  }, [isOpen]);

  // Set form data when editing or opening
  useEffect(() => {
    if (route) {
      setFormData({
        code: route.code || '',
        name: route.name || '',
        departureStationId: route.departureStationId ? route.departureStationId.toString() : '',
        arrivalStationId: route.arrivalStationId ? route.arrivalStationId.toString() : '',
        distanceKm: route.distanceKm !== null && route.distanceKm !== undefined ? route.distanceKm.toString() : '',
        estimatedDurationMinutes: route.estimatedDurationMinutes !== null && route.estimatedDurationMinutes !== undefined ? route.estimatedDurationMinutes.toString() : ''
      });
    } else {
      setFormData({
        code: '',
        name: '',
        departureStationId: '',
        arrivalStationId: '',
        distanceKm: '',
        estimatedDurationMinutes: ''
      });
    }
    setErrors({});
  }, [route, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    
    // Code validation
    const codeTrimmed = formData.code.trim();
    if (!codeTrimmed) {
      newErrors.code = 'Mã tuyến đường là bắt buộc';
    } else {
      const codeRegex = /^[A-Z0-9-]+$/i; // Case insensitive regex check, we will uppercase on submit
      if (!codeRegex.test(codeTrimmed)) {
        newErrors.code = 'Mã tuyến chỉ gồm chữ cái, chữ số và dấu gạch ngang (-)';
      }
    }

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Tên tuyến đường là bắt buộc';
    }

    // Stations validation
    if (!formData.departureStationId) {
      newErrors.departureStationId = 'Bến khởi hành là bắt buộc';
    }
    if (!formData.arrivalStationId) {
      newErrors.arrivalStationId = 'Bến kết thúc là bắt buộc';
    }
    if (formData.departureStationId && formData.arrivalStationId && formData.departureStationId === formData.arrivalStationId) {
      newErrors.arrivalStationId = 'Bến kết thúc phải khác bến khởi hành';
    }

    // Distance validation
    if (!formData.distanceKm.trim()) {
      newErrors.distanceKm = 'Khoảng cách là bắt buộc';
    } else {
      const dist = Number(formData.distanceKm);
      if (isNaN(dist)) {
        newErrors.distanceKm = 'Khoảng cách phải là một số';
      } else if (dist < 0) {
        newErrors.distanceKm = 'Khoảng cách phải lớn hơn hoặc bằng 0';
      }
    }

    // Estimated duration validation
    if (!formData.estimatedDurationMinutes.trim()) {
      newErrors.estimatedDurationMinutes = 'Thời gian di chuyển là bắt buộc';
    } else {
      const dur = Number(formData.estimatedDurationMinutes);
      if (isNaN(dur)) {
        newErrors.estimatedDurationMinutes = 'Thời gian di chuyển phải là một số';
      } else if (dur <= 0) {
        newErrors.estimatedDurationMinutes = 'Thời gian di chuyển phải lớn hơn 0';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Automatically uppercase code inputs
    const updatedValue = name === 'code' ? value.toUpperCase() : value;
    
    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue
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
      const payload = {
        code: formData.code.trim().toUpperCase(),
        name: formData.name.trim(),
        departureStationId: formData.departureStationId,
        arrivalStationId: formData.arrivalStationId,
        distanceKm: Number(formData.distanceKm),
        estimatedDurationMinutes: Number(formData.estimatedDurationMinutes)
      };

      await onSubmit(payload);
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
              {isEdit ? 'Cập Nhật Tuyến Đường' : 'Thêm Mới Tuyến Đường'}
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
                  Mã Tuyến <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  disabled={isEdit} // Do not allow editing code once created
                  placeholder="SG-DL"
                  className={`w-full rounded-lg border px-3 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.code ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  } ${isEdit ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : ''}`}
                />
                {errors.code && <p className="mt-1 text-xs text-red-500 font-medium">{errors.code}</p>}
              </div>

              {/* Name */}
              <div className="col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Tên Tuyến Đường <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="TP.HCM - Đà Lạt"
                  className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name}</p>}
              </div>
            </div>

            {/* Departure Station */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                Bến Khởi Hành <span className="text-red-500">*</span>
              </label>
              <select
                name="departureStationId"
                value={formData.departureStationId}
                onChange={handleChange}
                disabled={fetchingStations}
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.departureStationId ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              >
                <option value="">-- Chọn Bến Xe --</option>
                {stations.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </select>
              {errors.departureStationId && (
                <p className="mt-1 text-xs text-red-500 font-medium">{errors.departureStationId}</p>
              )}
            </div>

            {/* Arrival Station */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                Bến Kết Thúc <span className="text-red-500">*</span>
              </label>
              <select
                name="arrivalStationId"
                value={formData.arrivalStationId}
                onChange={handleChange}
                disabled={fetchingStations}
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.arrivalStationId ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              >
                <option value="">-- Chọn Bến Xe --</option>
                {stations.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </select>
              {errors.arrivalStationId && (
                <p className="mt-1 text-xs text-red-500 font-medium">{errors.arrivalStationId}</p>
              )}
            </div>

            {/* Distance & Estimated Duration */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Khoảng Cách (km) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="distanceKm"
                  value={formData.distanceKm}
                  onChange={handleChange}
                  placeholder="300"
                  step="0.1"
                  min="0"
                  className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.distanceKm ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.distanceKm && <p className="mt-1 text-xs text-red-500 font-medium">{errors.distanceKm}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Thời Gian Di Chuyển (phút) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="estimatedDurationMinutes"
                  value={formData.estimatedDurationMinutes}
                  onChange={handleChange}
                  placeholder="360"
                  min="1"
                  className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.estimatedDurationMinutes ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.estimatedDurationMinutes && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.estimatedDurationMinutes}</p>
                )}
              </div>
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
                disabled={submitting || fetchingStations}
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

export default RouteFormModal;
