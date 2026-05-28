import React, { useState, useEffect } from 'react';
import { X, CalendarDays, Loader2 } from 'lucide-react';
import routeApi from '../../../../api/routeApi';
import busApi from '../../../../api/busApi';
import driverApi from '../../../../api/driverApi';
import fareApi from '../../../../api/fareApi';

const TripFormModal = ({ isOpen, onClose, onSubmit, trip }) => {
  const isEditMode = !!trip;

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    routeId: '',
    busId: '',
    driverId: '',
    departureTime: '',
    estimatedArrivalTime: '',
    ticketPrice: 0
  });

  // Selector data
  const [routes, setRoutes] = useState([]);
  const [buses, setBuses] = useState([]);
  const [drivers, setDrivers] = useState([]);

  // UI state
  const [loadingSelectors, setLoadingSelectors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fareMessage, setFareMessage] = useState('');
  const [warning, setWarning] = useState('');
  const [loadingBusesDrivers, setLoadingBusesDrivers] = useState(false);

  // Convert Date object/ISO string to yyyy-MM-ddThh:mm format for datetime-local
  const formatForInput = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
  };

  useEffect(() => {
    if (isOpen) {
      if (isEditMode) {
        setFormData({
          code: trip.code || '',
          routeId: trip.route?.id || '',
          busId: trip.bus?.id || '',
          driverId: trip.driver?.id || '',
          departureTime: formatForInput(trip.departureTime),
          estimatedArrivalTime: formatForInput(trip.estimatedArrivalTime),
          ticketPrice: trip.ticketPrice || 0
        });
      } else {
        setFormData({
          code: '',
          routeId: '',
          busId: '',
          driverId: '',
          departureTime: '',
          estimatedArrivalTime: '',
          ticketPrice: 0
        });
      }
      setError(null);
      fetchSelectors();
    }
  }, [isOpen, trip, isEditMode]);

  const formatAvailableFrom = (dateTimeStr) => {
    if (!dateTimeStr) return 'Ngay bây giờ';
    try {
      const date = new Date(dateTimeStr);
      return date.toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (e) {
      return dateTimeStr;
    }
  };

  const fetchSelectors = async () => {
    setLoadingSelectors(true);
    try {
      // route: active=true
      const routeRes = await routeApi.getAllRoutes({ active: true, size: 1000 });
      let routeList = Array.isArray(routeRes?.content) ? routeRes.content : [];
      
      // Also ensure current route is in the list if editing
      if (isEditMode) {
        if (trip.route && !routeList.find(r => r.id === trip.route.id)) {
          routeList.push(trip.route);
        }
      }

      setRoutes(routeList);
    } catch (err) {
      setError('Tải dữ liệu danh mục thất bại. Vui lòng thử lại.');
    } finally {
      setLoadingSelectors(false);
    }
  };

  const fetchBusesAndDrivers = async (selectedRouteId, selectedDepartureTime) => {
    if (!selectedRouteId || !selectedDepartureTime) {
      setLoadingBusesDrivers(true);
      try {
        const [busRes, driverRes] = await Promise.all([
          busApi.getAllBuses({ active: true, size: 1000 }),
          driverApi.getAllDrivers({ active: true, size: 1000 })
        ]);
        let busList = Array.isArray(busRes?.content) ? busRes.content : [];
        let driverList = Array.isArray(driverRes?.content) ? driverRes.content : [];

        if (isEditMode) {
          if (trip.bus && !busList.find(b => b.id === trip.bus.id)) {
            busList = [trip.bus, ...busList];
          }
          if (trip.driver && !driverList.find(d => d.id === trip.driver.id)) {
            driverList = [trip.driver, ...driverList];
          }
        }
        setBuses(busList);
        setDrivers(driverList);
      } catch (err) {
        // Silently catch
      } finally {
        setLoadingBusesDrivers(false);
      }
      return;
    }

    const selectedRoute = routes.find(r => r.id === selectedRouteId);
    const departureStationId = selectedRoute?.departureStationId || null;

    if (!departureStationId) return;

    setLoadingBusesDrivers(true);
    try {
      let depTimeFormatted = selectedDepartureTime;
      if (depTimeFormatted && depTimeFormatted.length === 16) {
        depTimeFormatted = `${depTimeFormatted}:00`;
      }

      const params = {
        active: true,
        departureStationId,
        departureTime: depTimeFormatted,
        size: 1000
      };

      const [busRes, driverRes] = await Promise.all([
        busApi.getAllBuses(params),
        driverApi.getAllDrivers(params)
      ]);

      let busList = Array.isArray(busRes?.content) ? busRes.content : [];
      let driverList = Array.isArray(driverRes?.content) ? driverRes.content : [];

      if (isEditMode) {
        const originalRouteId = trip.route?.id || '';
        const originalDepTime = formatForInput(trip.departureTime);
        const currentFormDepTime = formatForInput(selectedDepartureTime);

        if (selectedRouteId === originalRouteId && currentFormDepTime === originalDepTime) {
          if (trip.bus && !busList.find(b => b.id === trip.bus.id)) {
            busList = [trip.bus, ...busList];
          }
          if (trip.driver && !driverList.find(d => d.id === trip.driver.id)) {
            driverList = [trip.driver, ...driverList];
          }
        }
      }

      setBuses(busList);
      setDrivers(driverList);

      // Check if selected bus/driver becomes invalid
      if (formData.busId && !busList.find(b => b.id === formData.busId)) {
        setFormData(prev => ({ ...prev, busId: '' }));
        setWarning('Xe đã chọn trước đó không có mặt tại bến xuất phát hoặc chưa sẵn sàng. Đã xóa lựa chọn.');
      }
      if (formData.driverId && !driverList.find(d => d.id === formData.driverId)) {
        setFormData(prev => ({ ...prev, driverId: '' }));
        setWarning('Tài xế đã chọn trước đó không có mặt tại bến xuất phát hoặc chưa sẵn sàng. Đã xóa lựa chọn.');
      }
    } catch (err) {
      setError('Tải danh sách xe và tài xế khả dụng thất bại.');
    } finally {
      setLoadingBusesDrivers(false);
    }
  };

  useEffect(() => {
    if (isOpen && routes.length > 0) {
      fetchBusesAndDrivers(formData.routeId, formData.departureTime);
    }
  }, [formData.routeId, formData.departureTime, routes, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'routeId' || name === 'departureTime') {
        next.busId = '';
        next.driverId = '';
        setWarning('');
      }
      return next;
    });
  };

  // Auto-fill ticketPrice when routeId or busId changes
  useEffect(() => {
    const fetchSuggestedFare = async () => {
      if (formData.routeId && formData.busId) {
        // Find selected bus to get busType
        const selectedBus = buses.find(b => b.id === formData.busId);
        if (selectedBus && selectedBus.busType) {
          try {
            const res = await fareApi.suggestFare({
              routeId: formData.routeId,
              busType: selectedBus.busType
            });
            const data = res.data || res;
            if (data && data.price) {
              setFormData(prev => ({ ...prev, ticketPrice: data.price }));
              setFareMessage('Đã áp dụng giá đề xuất từ cấu hình giá vé. Bạn vẫn có thể chỉnh sửa giá thủ công.');
            }
          } catch (err) {

            setFareMessage('Chưa có cấu hình giá vé phù hợp. Vui lòng nhập giá thủ công.');
          }
        }
      } else {
        setFareMessage('');
      }
    };

    fetchSuggestedFare();
  }, [formData.routeId, formData.busId, buses]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Date Validation
    const depTime = new Date(formData.departureTime);
    const arrTime = new Date(formData.estimatedArrivalTime);
    const now = new Date();

    if (depTime <= now) {
      setError('Thời gian khởi hành phải ở tương lai.');
      return;
    }
    if (arrTime <= depTime) {
      setError('Thời gian đến dự kiến phải sau thời gian khởi hành.');
      return;
    }

    if (formData.ticketPrice < 0) {
      setError('Giá vé không được âm.');
      return;
    }

    setIsSubmitting(true);
    try {
      const normalizeDateTime = (value) => {
        if (!value) return value;
        return value.length === 16 ? `${value}:00` : value;
      };

      // Format to proper LocalDateTime string without Z
      const payload = {
        ...formData,
        departureTime: normalizeDateTime(formData.departureTime),
        estimatedArrivalTime: normalizeDateTime(formData.estimatedArrivalTime),
        ticketPrice: Number(formData.ticketPrice)
      };

      await onSubmit(payload);
    } catch (err) {

      // Wait for parent to handle error or set it here if desired
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <CalendarDays className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {isEditMode ? 'Cập Nhật Chuyến Xe' : 'Tạo Chuyến Xe Mới'}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {isEditMode ? 'Chỉnh sửa thông tin chuyến xe đã lên lịch' : 'Điền thông tin để tạo chuyến xe mới'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}

          {warning && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl text-sm flex items-center justify-between">
              <span className="font-medium">⚠️ {warning}</span>
              <button 
                type="button" 
                onClick={() => setWarning('')} 
                className="text-amber-600 hover:text-amber-800 font-bold ml-2 transition-colors"
              >
                ✕
              </button>
            </div>
          )}

          {(!loadingSelectors && !loadingBusesDrivers && formData.routeId && formData.departureTime && (buses.length === 0 || drivers.length === 0)) && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl text-sm font-medium">
              ⚠️ Không có xe/tài xế phù hợp tại bến xuất phát vào thời gian này.
            </div>
          )}

          <form id="tripForm" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* 1. Route */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-semibold text-gray-700">Tuyến đường <span className="text-red-500">*</span></label>
                <select
                  name="routeId"
                  required
                  value={formData.routeId}
                  onChange={handleChange}
                  disabled={loadingSelectors}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors bg-white disabled:bg-gray-100 disabled:text-gray-500"
                >
                  <option value="">{loadingSelectors ? 'Đang tải dữ liệu...' : '-- Chọn tuyến đường --'}</option>
                  {routes.map(r => (
                    <option key={r.id} value={r.id}>{r.code} - {r.name}</option>
                  ))}
                </select>
              </div>

              {/* 2. Departure Time */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Giờ khởi hành <span className="text-red-500">*</span></label>
                <input
                  type="datetime-local"
                  name="departureTime"
                  required
                  value={formData.departureTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>

              {/* Estimated Arrival Time */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Giờ đến dự kiến <span className="text-red-500">*</span></label>
                <input
                  type="datetime-local"
                  name="estimatedArrivalTime"
                  required
                  value={formData.estimatedArrivalTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>

              {/* 3. Bus */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Xe <span className="text-red-500">*</span></label>
                <select
                  name="busId"
                  required
                  value={formData.busId}
                  onChange={handleChange}
                  disabled={loadingSelectors || loadingBusesDrivers || !formData.routeId || !formData.departureTime}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors bg-white disabled:bg-gray-100 disabled:text-gray-400 text-xs md:text-sm"
                >
                  <option value="">
                    {!formData.routeId || !formData.departureTime 
                      ? '-- Chọn tuyến đường và giờ khởi hành trước --' 
                      : loadingBusesDrivers 
                        ? 'Đang tải danh sách xe...' 
                        : '-- Chọn xe --'}
                  </option>
                  {buses.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.licensePlate} - {b.name} ({b.currentStationName ? `📍 Hiện tại: ${b.currentStationName}` : '📍 Chưa có lịch sử chuyến'} | {b.availableFrom ? `🕒 Sẵn sàng: ${formatAvailableFrom(b.availableFrom)}` : '🕒 Sẵn sàng ngay'})
                    </option>
                  ))}
                </select>
                {(!formData.routeId || !formData.departureTime) && (
                  <p className="text-xs text-amber-600 mt-1 select-none font-medium">
                    ⚠️ Vui lòng chọn tuyến đường và giờ khởi hành trước.
                  </p>
                )}
              </div>

              {/* Driver */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Tài xế <span className="text-red-500">*</span></label>
                <select
                  name="driverId"
                  required
                  value={formData.driverId}
                  onChange={handleChange}
                  disabled={loadingSelectors || loadingBusesDrivers || !formData.routeId || !formData.departureTime}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors bg-white disabled:bg-gray-100 disabled:text-gray-400 text-xs md:text-sm"
                >
                  <option value="">
                    {!formData.routeId || !formData.departureTime 
                      ? '-- Chọn tuyến đường và giờ khởi hành trước --' 
                      : loadingBusesDrivers 
                        ? 'Đang tải danh sách tài xế...' 
                        : '-- Chọn tài xế --'}
                  </option>
                  {drivers.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.code} - {d.fullName} ({d.currentStationName ? `📍 Hiện tại: ${d.currentStationName}` : '📍 Chưa có lịch sử chuyến'} | {d.availableFrom ? `🕒 Sẵn sàng: ${formatAvailableFrom(d.availableFrom)}` : '🕒 Sẵn sàng ngay'})
                    </option>
                  ))}
                </select>
                {(!formData.routeId || !formData.departureTime) && (
                  <p className="text-xs text-amber-600 mt-1 select-none font-medium">
                    ⚠️ Vui lòng chọn tuyến đường và giờ khởi hành trước.
                  </p>
                )}
              </div>

              {/* 4. Ticket Price */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-semibold text-gray-700">Giá vé (VNĐ) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  name="ticketPrice"
                  required
                  min="0"
                  value={formData.ticketPrice}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="VD: 150000"
                />
                {fareMessage && (
                  <p className={`text-sm mt-1 ${fareMessage.includes('Chưa có') ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {fareMessage}
                  </p>
                )}
              </div>

              {/* 5. Code */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-semibold text-gray-700">Mã chuyến xe <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="code"
                  required
                  value={formData.code}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="VD: TRP-HCM-DL-001"
                />
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Hủy bỏ
          </button>
          <button
            type="submit"
            form="tripForm"
            disabled={isSubmitting || loadingSelectors}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {isEditMode ? 'Lưu Thay Đổi' : 'Tạo Chuyến Xe'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TripFormModal;
