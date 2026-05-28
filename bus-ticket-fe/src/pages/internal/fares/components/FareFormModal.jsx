import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

const FareFormModal = ({ isOpen, onClose, onSubmit, fare, routes }) => {
  const [formData, setFormData] = useState({
    code: '',
    routeId: '',
    busType: '',
    price: '',
    currency: 'VND'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (fare) {
      setFormData({
        code: fare.code || '',
        routeId: fare.routeId || '',
        busType: fare.busType || '',
        price: fare.price || '',
        currency: fare.currency || 'VND'
      });
    } else {
      setFormData({
        code: '',
        routeId: '',
        busType: '',
        price: '',
        currency: 'VND'
      });
    }
    setErrors({});
  }, [fare, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.code.trim()) newErrors.code = 'Vui lòng nhập mã giá vé';
    if (!formData.routeId) newErrors.routeId = 'Vui lòng chọn tuyến đường';
    if (!formData.busType) newErrors.busType = 'Vui lòng chọn loại xe';
    if (formData.price === '' || isNaN(formData.price) || Number(formData.price) < 0) {
      newErrors.price = 'Vui lòng nhập giá hợp lệ (>= 0)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setIsSubmitting(true);
      await onSubmit({
        ...formData,
        code: formData.code.trim().toUpperCase(),
        price: Number(formData.price)
      });
    } catch (error) {
      // Error handled by parent
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900">
            {fare ? 'Cập Nhật Giá Vé' : 'Thêm Cấu Hình Giá Mới'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {/* Helper Text */}
          <div className="mb-6 bg-blue-50 text-blue-800 px-4 py-3 rounded-lg border border-blue-100 flex gap-3 items-start">
            <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed">
              <strong>Lưu ý:</strong> Giá vé này dùng làm cấu hình giá cơ bản. 
              Các chuyến xe đã tạo trước đó sẽ <strong>không</strong> tự động thay đổi giá.
            </p>
          </div>

          <form id="fare-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Code */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Mã giá vé <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                placeholder="VD: FARE-HCM-DL-VIP"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors uppercase ${
                  errors.code 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                    : 'border-gray-300 focus:border-primary focus:ring-primary/20'
                }`}
              />
              {errors.code && <p className="mt-1 text-sm text-red-500">{errors.code}</p>}
            </div>

            {/* Route */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Tuyến đường <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.routeId}
                onChange={(e) => setFormData({...formData, routeId: e.target.value})}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                  errors.routeId 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                    : 'border-gray-300 focus:border-primary focus:ring-primary/20'
                }`}
              >
                <option value="">-- Chọn tuyến đường --</option>
                {routes.map(route => (
                  <option key={route.id} value={route.id}>
                    {route.code} - {route.name}
                  </option>
                ))}
              </select>
              {errors.routeId && <p className="mt-1 text-sm text-red-500">{errors.routeId}</p>}
            </div>

            {/* Bus Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Loại xe <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.busType}
                onChange={(e) => setFormData({...formData, busType: e.target.value})}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                  errors.busType 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                    : 'border-gray-300 focus:border-primary focus:ring-primary/20'
                }`}
              >
                <option value="">-- Chọn loại xe --</option>
                <option value="SEAT_16">Xe ghế ngồi 16 chỗ</option>
                <option value="SEAT_29">Xe ghế ngồi 29 chỗ</option>
                <option value="SEAT_45">Xe ghế ngồi 45 chỗ</option>
                <option value="SLEEPER_34">Xe giường nằm 34 chỗ</option>
                <option value="SLEEPER_40">Xe giường nằm 40 chỗ</option>
                <option value="VIP_22">Xe VIP 22 chỗ</option>
              </select>
              {errors.busType && <p className="mt-1 text-sm text-red-500">{errors.busType}</p>}
            </div>



            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Giá vé (VND) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="1000"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                placeholder="Ví dụ: 350000"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                  errors.price 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                    : 'border-gray-300 focus:border-primary focus:ring-primary/20'
                }`}
              />
              {errors.price && <p className="mt-1 text-sm text-red-500">{errors.price}</p>}
            </div>

            {/* Currency */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Tiền tệ <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value="VND"
                disabled
                className="w-full px-4 py-2 border border-gray-200 bg-gray-100 text-gray-500 rounded-lg cursor-not-allowed"
              />
              <p className="mt-1 text-xs text-gray-400">Hệ thống chỉ hỗ trợ VND</p>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-gray-600 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Hủy Bỏ
          </button>
          <button
            form="fare-form"
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
          >
            <Save className="w-4 h-4" />
            {isSubmitting ? 'Đang lưu...' : 'Lưu Dữ Liệu'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default FareFormModal;
