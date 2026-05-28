import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  AlertCircle,
  CheckCircle,
  XCircle,
  CreditCard,
  Clock,
  ExternalLink
} from 'lucide-react';
import paymentApi from '../../../api/paymentApi';
import { formatCurrency } from '../../../utils/formatters';

const PaymentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayment();
  }, [id]);

  const fetchPayment = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await paymentApi.getPaymentById(id);
      if (res && res.id) {
        setPayment(res);
      } else {
        setError('Không tìm thấy thông tin giao dịch thanh toán.');
      }
    } catch (err) {

      setError(err.message || 'Tải chi tiết thanh toán thất bại.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Skeleton Header */}
        <div className="flex items-center gap-4 animate-pulse">
          <div className="w-9 h-9 bg-gray-200 rounded-full"></div>
          <div className="space-y-2">
            <div className="h-6 bg-gray-200 rounded w-48"></div>
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </div>
        </div>
        {/* Skeleton Body */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-64 bg-gray-100 rounded-xl border border-gray-200 animate-pulse"></div>
            <div className="h-48 bg-gray-100 rounded-xl border border-gray-200 animate-pulse"></div>
          </div>
          <div className="h-64 bg-gray-100 rounded-xl border border-gray-200 animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (error && !payment) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-xl text-center max-w-lg mx-auto mt-10">
        <AlertCircle className="w-12 h-12 mx-auto mb-3" />
        <h2 className="text-lg font-bold">Lỗi tải dữ liệu</h2>
        <p className="mt-2 text-sm">{error}</p>
        <button
          onClick={() => navigate('/internal/admin/payments')}
          className="mt-4 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          Quay lại danh sách
        </button>
      </div>
    );
  }

  if (!payment) return null;

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">Chờ xử lý</span>;
      case 'SUCCESS':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Thành công</span>;
      case 'FAILED':
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">Thất bại</span>;
      case 'CANCELLED':
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">Đã hủy</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">{status}</span>;
    }
  };

  const renderMethodLabel = (method) => {
    switch (method) {
      case 'CASH':
        return 'Tiền mặt';
      case 'BANK_TRANSFER':
        return 'Chuyển khoản';
      case 'VNPAY':
        return 'VNPay';
      default:
        return method;
    }
  };

  const renderProviderLabel = (provider) => {
    switch (provider) {
      case 'COUNTER':
        return 'Tại quầy';
      case 'VNPAY':
        return 'VNPay';
      default:
        return provider;
    }
  };

  const renderBookingStatusBadge = (status) => {
    switch (status) {
      case 'PENDING_PAYMENT':
        return <span className="px-2.5 py-0.5 bg-yellow-50 text-yellow-700 rounded-full text-xs font-medium border border-yellow-100">Chờ thanh toán</span>;
      case 'PAID':
        return <span className="px-2.5 py-0.5 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-100">Đã thanh toán</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-0.5 bg-red-50 text-red-700 rounded-full text-xs font-medium border border-red-100">Đã hủy</span>;
      case 'EXPIRED':
        return <span className="px-2.5 py-0.5 bg-gray-50 text-gray-700 rounded-full text-xs font-medium border border-gray-100">Đã hết hạn</span>;
      default:
        return <span className="px-2.5 py-0.5 bg-gray-50 text-gray-700 rounded-full text-xs font-medium border border-gray-100">{status}</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Navigation */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/internal/admin/payments')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors border border-gray-200 bg-white shadow-sm"
            title="Quay lại danh sách thanh toán"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              Chi tiết thanh toán: {payment.code}
              {renderStatusBadge(payment.status)}
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Giao dịch tạo lúc: {new Date(payment.createdAt).toLocaleString('vi-VN')}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate(`/internal/admin/bookings/${payment.bookingId}`)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm text-sm"
        >
          <ExternalLink className="w-4 h-4 text-gray-500" />
          <span>Chi tiết Booking</span>
        </button>
      </div>

      {/* Dynamic Status Summary Cards */}
      {payment.status === 'SUCCESS' && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-start gap-3 shadow-sm">
          <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-base">Thanh toán thành công</h3>
            <p className="text-sm mt-0.5 text-emerald-700">
              Giao dịch thanh toán trị giá <span className="font-bold">{formatCurrency(payment.amount)}</span> bằng phương thức <span className="font-bold">{renderMethodLabel(payment.method)}</span> đã được đối soát thành công và cập nhật vào hệ thống.
            </p>
          </div>
        </div>
      )}

      {(payment.status === 'FAILED' || payment.status === 'CANCELLED') && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-start gap-3 shadow-sm">
          <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-base">Thanh toán không thành công ({payment.status === 'FAILED' ? 'Thất bại' : 'Đã hủy'})</h3>
            <p className="text-sm mt-0.5 text-red-700">
              Giao dịch này không thành công hoặc đã bị hủy bỏ bởi kiểm soát viên/khách hàng. Booking tương ứng vẫn duy trì trạng thái chưa hoàn tất thanh toán.
            </p>
          </div>
        </div>
      )}

      {payment.status === 'PENDING' && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl flex items-start gap-3 shadow-sm">
          <Clock className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-base">Giao dịch chờ xử lý</h3>
            <p className="text-sm mt-0.5 text-amber-700">
              Giao dịch thanh toán đang ở trạng thái chờ xử lý hoặc chờ phản hồi từ cổng thanh toán VNPay. Hãy kiểm tra lại sau khi cổng thanh toán gửi dữ liệu IPN phản hồi.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Payment Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              <span>Thông tin giao dịch thanh toán</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6 text-sm">
              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Mã thanh toán</span>
                <div className="font-bold text-gray-900 text-base">{payment.code}</div>
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Số tiền thanh toán</span>
                <div className="font-bold text-2xl text-red-600">{formatCurrency(payment.amount)}</div>
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Phương thức thanh toán</span>
                <div className="font-medium text-gray-900">{renderMethodLabel(payment.method)}</div>
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Nhà cung cấp</span>
                <div className="font-medium text-gray-900">{renderProviderLabel(payment.provider)}</div>
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Mã tham chiếu (Mã giao dịch)</span>
                <div className="font-mono bg-gray-50 px-2 py-1 rounded border border-gray-100 text-gray-800 font-medium inline-block">
                  {payment.transactionRef || 'Không có (Thanh toán tiền mặt)'}
                </div>
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Thời gian thanh toán</span>
                <div className="font-medium text-gray-900">
                  {payment.paidAt ? new Date(payment.paidAt).toLocaleString('vi-VN') : 'Chưa ghi nhận'}
                </div>
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Thời gian tạo giao dịch</span>
                <div className="font-medium text-gray-700">{new Date(payment.createdAt).toLocaleString('vi-VN')}</div>
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Thời gian cập nhật cuối</span>
                <div className="font-medium text-gray-700">{new Date(payment.updatedAt).toLocaleString('vi-VN')}</div>
              </div>
            </div>

            {payment.note && (
              <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Ghi chú giao dịch:</span>
                <p className="text-sm text-gray-700 font-medium whitespace-pre-wrap">{payment.note}</p>
              </div>
            )}
          </div>

          {/* Section: Route/Trip Info */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Thông tin chuyến xe liên quan</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">Tuyến đường</span>
                <div className="font-semibold text-gray-900 flex items-center gap-1">
                  {payment.routeName || 'N/A'}
                </div>
              </div>

              <div>
                <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">Chuyến xe</span>
                <div className="font-semibold text-gray-900">{payment.tripCode || 'N/A'}</div>
              </div>

              <div>
                <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">Khởi hành</span>
                <div className="font-semibold text-gray-900 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {payment.paidAt ? new Date(payment.createdAt).toLocaleDateString('vi-VN') : 'N/A'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Details */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              <span>Khách hàng & Đặt vé</span>
            </h2>

            <div className="space-y-4 text-sm">
              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-0.5">Họ và tên khách</span>
                <div className="font-bold text-gray-900 text-base">{payment.customerName}</div>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider">Số điện thoại</span>
                  <div className="font-medium text-gray-900">{payment.customerPhone || 'Không cung cấp'}</div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Mã Booking</span>
                <div className="flex items-center justify-between">
                  <Link 
                    to={`/internal/admin/bookings/${payment.bookingId}`}
                    className="font-bold text-primary hover:underline text-base flex items-center gap-1"
                  >
                    {payment.bookingCode}
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                  {renderBookingStatusBadge(payment.bookingStatus)}
                </div>
                {payment.bookingId && (
                  <div className="mt-2 text-right">
                    <Link
                      to={`/internal/admin/tickets?bookingId=${payment.bookingId}`}
                      className="text-xs text-primary hover:underline font-bold inline-flex items-center gap-1"
                    >
                      <span>Xem vé của booking</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              <div>
                <span className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-0.5">Loại đặt vé</span>
                <div className="font-medium text-gray-800">
                  {payment.bookingType === 'COUNTER' ? 'Bán tại quầy' : 'Đặt trực tuyến'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentDetailPage;
