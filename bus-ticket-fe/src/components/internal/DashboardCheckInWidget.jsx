import React, { useState, useEffect } from 'react';
import { CreditCard, AlertCircle, RefreshCw, CheckCircle2, History } from 'lucide-react';
import paymentApi from '../../api/paymentApi';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

const DashboardCheckInWidget = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecentPayments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await paymentApi.getAllPayments({ page: 0, size: 50 });
      
      // Filter for SUCCESS, sort by paidAt DESC, take latest 5 items
      const filtered = (response?.content || [])
        .filter(payment => payment.status === 'SUCCESS')
        .sort((a, b) => new Date(b.paidAt || b.createdAt) - new Date(a.paidAt || a.createdAt))
        .slice(0, 5);

      setPayments(filtered);
    } catch (err) {

      setError("Không thể tải danh sách thanh toán");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentPayments();
  }, []);

  const getMethodLabel = (method) => {
    switch (method) {
      case 'CASH':
        return 'Tiền mặt';
      case 'VNPAY':
        return 'VNPAY';
      default:
        return method || 'Khác';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col h-[400px]">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-sm">Giao dịch thành công gần đây</h3>
            <p className="text-[10px] text-gray-400 font-medium">Lịch sử giao dịch mới nhất (Tối đa 5)</p>
          </div>
        </div>
        <button 
          onClick={fetchRecentPayments}
          disabled={loading}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
          title="Tải lại dữ liệu"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto mt-4 custom-scrollbar">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex gap-4 p-3 border border-gray-100 rounded-xl animate-pulse">
                <div className="w-10 h-10 bg-gray-100 rounded-full"></div>
                <div className="flex-1 space-y-2 py-0.5">
                  <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <AlertCircle className="w-8 h-8 text-rose-500 mb-2" />
            <p className="text-sm font-medium text-gray-500">{error}</p>
            <button 
              onClick={fetchRecentPayments}
              className="mt-3 text-xs font-bold text-primary hover:underline"
            >
              Thử lại
            </button>
          </div>
        ) : payments.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4 select-none">
            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-3">
              <History className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-gray-700">Chưa có thanh toán gần đây</p>
            <p className="text-xs text-gray-400 mt-1 max-w-xs">
              Hệ thống chưa ghi nhận bất kỳ giao dịch thành công nào trong hôm nay.
            </p>
          </div>
        ) : (
          <div className="space-y-3 pr-1">
            {payments.map((payment) => (
              <div 
                key={payment.id} 
                className="flex items-center justify-between p-3.5 border border-gray-50 hover:border-gray-100 rounded-xl hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Status Check Icon */}
                  <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  
                  {/* Payment Details */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-gray-800 text-xs sm:text-sm">
                        Code: {payment.bookingCode || payment.booking?.bookingCode || payment.code || 'N/A'}
                      </span>
                      <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                        {payment.methodLabel || getMethodLabel(payment.paymentMethod || payment.method)}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-0.5 font-medium">
                      Thời gian: {formatDateTime(payment.paidAt || payment.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Amount */}
                <span className="text-sm font-extrabold text-emerald-600 flex-shrink-0">
                  +{formatCurrency(payment.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCheckInWidget;
