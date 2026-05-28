import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const MapLocationFields = ({ 
  address = '', 
  latitude = '', 
  longitude = '', 
  onChange, 
  errors = {}, 
  disabled = false 
}) => {
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (onChange) {
      onChange(name, value);
    }
  };

  return (
    <div className="space-y-4 bg-gray-50/50 p-4 rounded-xl border border-gray-200/60 select-none">
      <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-200/50 pb-2">
        <MapPin className="w-4 h-4 text-primary" />
        <span>Thông tin vị trí & bản đồ</span>
      </h4>

      {/* Address */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
          Địa chỉ chi tiết <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            name="address"
            value={address}
            onChange={handleInputChange}
            disabled={disabled}
            placeholder="Nhập số nhà, tên đường, phường/xã..."
            className={`w-full rounded-lg border pl-3 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white ${
              errors.address ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
            }`}
          />
        </div>
        {errors.address && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.address}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Latitude */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
            Vĩ độ (Latitude)
          </label>
          <div className="relative">
            <input
              type="text"
              name="latitude"
              value={latitude}
              onChange={handleInputChange}
              disabled={disabled}
              placeholder="Ví dụ: 10.8143"
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white ${
                errors.latitude ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
              }`}
            />
          </div>
          {errors.latitude && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.latitude}</p>}
        </div>

        {/* Longitude */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
            Kinh độ (Longitude)
          </label>
          <div className="relative">
            <input
              type="text"
              name="longitude"
              value={longitude}
              onChange={handleInputChange}
              disabled={disabled}
              placeholder="Ví dụ: 106.7118"
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white ${
                errors.longitude ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary'
              }`}
            />
          </div>
          {errors.longitude && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.longitude}</p>}
        </div>
      </div>

      <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
        * Vĩ độ phải nằm trong khoảng [-90; 90], Kinh độ nằm trong khoảng [-180; 180].<br />
        * Nếu bạn nhập một trong hai tọa độ, trường còn lại cũng bắt buộc phải nhập để hệ thống hiển thị được bản đồ.
      </p>
    </div>
  );
};

export default MapLocationFields;
