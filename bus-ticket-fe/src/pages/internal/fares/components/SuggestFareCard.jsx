import React, { useState } from 'react';
import { Search, Calculator } from 'lucide-react';
import fareApi from '../../../../api/fareApi';

const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const SuggestFareCard = ({ routes }) => {
  const [params, setParams] = useState({
    routeId: '',
    busType: ''
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSuggest = async () => {
    if (!params.routeId || !params.busType) {
      setError('Vui lòng chọn đủ Tuyến đường và Loại xe.');
      setResult(null);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fareApi.suggestFare(params);
      const data = res.data || res;
      if (data) {
        setResult(data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Không tìm thấy cấu hình giá vé phù hợp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-xl border border-indigo-100 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
      <div className="flex-1 space-y-4 w-full">
        <div className="flex items-center gap-2 text-indigo-800 font-bold">
          <Calculator className="w-5 h-5" />
          <h3 className="text-lg">Tra cứu giá vé đề xuất</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <select
            value={params.routeId}
            onChange={(e) => setParams({ ...params, routeId: e.target.value })}
            className="w-full px-3 py-2 border border-indigo-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="">-- Chọn Tuyến đường --</option>
            {routes.map(route => (
              <option key={route.id} value={route.id}>
                {route.code} - {route.name}
              </option>
            ))}
          </select>

          <select
            value={params.busType}
            onChange={(e) => setParams({ ...params, busType: e.target.value })}
            className="w-full px-3 py-2 border border-indigo-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="">-- Chọn Loại Xe --</option>
            <option value="SEAT_16">Xe ghế ngồi 16 chỗ</option>
            <option value="SEAT_29">Xe ghế ngồi 29 chỗ</option>
            <option value="SEAT_45">Xe ghế ngồi 45 chỗ</option>
            <option value="SLEEPER_34">Xe giường nằm 34 chỗ</option>
            <option value="SLEEPER_40">Xe giường nằm 40 chỗ</option>
            <option value="VIP_22">Xe VIP 22 chỗ</option>
          </select>
        </div>
        
        {error && (
          <p className="text-sm font-medium text-red-500 mt-2">{error}</p>
        )}
      </div>

      <div className="flex flex-col items-center justify-center min-w-[200px] border-l border-indigo-200 pl-6 space-y-3 w-full md:w-auto">
        {result ? (
          <div className="text-center w-full bg-white p-3 rounded-lg shadow-sm border border-indigo-100">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Giá đề xuất</p>
            <p className="text-2xl font-bold text-emerald-600">{formatCurrency(result.price)}</p>
            <p className="text-xs text-gray-400 mt-1">Mã: {result.code}</p>
          </div>
        ) : (
          <button
            onClick={handleSuggest}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-70"
          >
            <Search className="w-4 h-4" />
            {loading ? 'Đang tra cứu...' : 'Tra Cứu'}
          </button>
        )}
        
        {result && (
          <button
            onClick={() => {
              setResult(null);
              setParams({ routeId: '', busType: '' });
              setError(null);
            }}
            className="text-sm text-indigo-600 hover:text-indigo-800 underline transition-colors"
          >
            Tra cứu mới
          </button>
        )}
      </div>
    </div>
  );
};

export default SuggestFareCard;
