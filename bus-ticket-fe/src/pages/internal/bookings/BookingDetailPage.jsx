import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Bus, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  CreditCard
} from 'lucide-react';
import bookingApi from '../../../api/bookingApi';
import paymentApi from '../../../api/paymentApi';
import { formatCurrency } from '../../../utils/formatters';
import ticketApi from '../../../api/ticketApi';

const BookingDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Payment states
  const [payments, setPayments] = useState([]);
  const [paymentsLoading, setPaymentsLoading] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [transactionRef, setTransactionRef] = useState('');
  const [paymentNote, setPaymentNote] = useState('');

  // Ticket states
  const [tickets, setTickets] = useState([]);
  const [ticketsLoading, setTicketsLoading] = useState(false);

  useEffect(() => {
    fetchBooking();
    fetchPayments();
    fetchTickets();
  }, [id]);

  const fetchPayments = async () => {
    setPaymentsLoading(true);
    try {
      const res = await paymentApi.getPaymentsByBooking(id);
      if (res && Array.isArray(res)) {
        setPayments(res);
      } else {
        setPayments([]);
      }
    } catch (err) {

    } finally {
      setPaymentsLoading(false);
    }
  };

  const fetchTickets = async () => {
    setTicketsLoading(true);
    try {
      const res = await ticketApi.getTicketsByBooking(id);
      if (res && Array.isArray(res)) {
        // Sort seatNumber ASC at client-side
        const sorted = [...res].sort((a, b) => a.seatNumber.localeCompare(b.seatNumber, undefined, { numeric: true, sensitivity: 'base' }));
        setTickets(sorted);
      } else {
        setTickets([]);
      }
    } catch (err) {

    } finally {
      setTicketsLoading(false);
    }
  };

  const handleGenerateTickets = async () => {
    if (actionLoading) return;
    setActionLoading(true);
    setError('');
    setSuccess('');
    try {
      await ticketApi.generateTickets(id);
      setSuccess('Phát hành lại vé thành công!');
      await fetchTickets();
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Phát hành vé thất bại.');
    } finally {
      setActionLoading(false);
    }
  };

  const fetchBooking = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await bookingApi.getBookingById(id);
      if (res && res.id) {
        setBooking(res);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Tải chi tiết booking thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (actionFn, successMsg) => {
    if (!window.confirm('Bạn có chắc chắn muốn thực hiện thao tác này?')) return;
    
    setActionLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await actionFn(id);
      if (res && res.id) {
        setSuccess(successMsg);
        setBooking(res);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Thao tác thất bại');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmCounterPayment = async (e) => {
    e.preventDefault();
    if (submitLoading) return;
    setSubmitLoading(true);
    setError('');
    setSuccess('');
    try {
      const payload = {
        bookingId: id,
        method: paymentMethod,
        amount: booking.totalAmount,
        transactionRef: transactionRef.trim() || null,
        note: paymentNote.trim() || null
      };

      await paymentApi.confirmCounterPayment(payload);
      
      setSuccess('Xác nhận thanh toán tại quầy thành công!');
      setIsPaymentModalOpen(false);
      
      // Reset modal inputs
      setPaymentMethod('CASH');
      setTransactionRef('');
      setPaymentNote('');
      
      // Reload booking details, payment history, and tickets instantly
      await fetchBooking();
      await fetchPayments();
      await fetchTickets();
    } catch (err) {

      let detailedMsg = '';
      
      const errMsg = err.message || (err.data && err.data.message) || '';
      
      if (errMsg.includes('PAYMENT_ALREADY_SUCCESS') || errMsg.includes('Booking đã được thanh toán thành công') || (err.data && err.data.errorCode === 'PAYMENT_ALREADY_SUCCESS')) {
        detailedMsg = 'Booking này đã được thanh toán trước đó.';
      } else if (errMsg.includes('BOOKING_NOT_PAYABLE') || errMsg.includes('Trạng thái booking không cho phép thanh toán') || (err.data && err.data.errorCode === 'BOOKING_NOT_PAYABLE')) {
        detailedMsg = 'Booking hiện không thể thanh toán.';
      } else if (err.data && err.data.message) {
        detailedMsg = err.data.message;
      }
      
      setError(detailedMsg || err.message || 'Xác nhận thanh toán thất bại.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-3 text-gray-500">Đang tải dữ liệu...</span>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-xl text-center">
        <AlertCircle className="w-12 h-12 mx-auto mb-3" />
        <h2 className="text-lg font-bold">Lỗi tải dữ liệu</h2>
        <p className="mt-2">{error}</p>
        <button
          onClick={() => navigate('/internal/admin/bookings')}
          className="mt-4 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg transition-colors"
        >
          Quay lại danh sách
        </button>
      </div>
    );
  }

  if (!booking) return null;

  const isPending = booking.status === 'PENDING_PAYMENT';

  const isPaid = booking.status === 'PAID';

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'PENDING_PAYMENT':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">Chờ thanh toán</span>;
      case 'PAID':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Đã thanh toán</span>;
      case 'CANCELLED':
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">Đã hủy</span>;
      case 'EXPIRED':
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">Đã hết hạn</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">{status}</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/internal/admin/bookings')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              Chi tiết Booking: {booking.code}
              {renderStatusBadge(booking.status)}
            </h1>
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-4">
              <span>Loại: <span className="font-medium text-gray-700">{booking.bookingTypeLabel}</span></span>
              <span>Tạo lúc: {new Date(booking.createdAt).toLocaleString('vi-VN')}</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleAction(bookingApi.expireBooking, 'Đã cập nhật trạng thái hết hạn')}
            disabled={!isPending || actionLoading}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            title={!isPending ? 'Chỉ áp dụng cho booking Chờ thanh toán' : ''}
          >
            <Clock className="w-4 h-4" />
            <span>Hết hạn</span>
          </button>
          <button
            onClick={() => handleAction(bookingApi.cancelBooking, 'Hủy booking thành công')}
            disabled={!isPending || actionLoading}
            className="flex items-center gap-2 px-4 py-2 border border-red-200 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            title={!isPending ? 'Chỉ áp dụng cho booking Chờ thanh toán' : ''}
          >
            <XCircle className="w-4 h-4" />
            <span>Hủy</span>
          </button>
          <button
            onClick={() => {
              if (isPaid) return;
              setIsPaymentModalOpen(true);
            }}
            disabled={(!isPending && !isPaid) || isPaid || actionLoading}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow-md"
            title={isPaid ? 'Booking đã được thanh toán' : (!isPending ? 'Chỉ áp dụng cho booking Chờ thanh toán' : '')}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Xác nhận thanh toán</span>
          </button>
        </div>
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="bg-green-50 text-green-700 p-4 rounded-lg flex items-start gap-3">
          <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Thông tin chuyến xe */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Thông tin chuyến xe</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="block text-sm text-gray-500 mb-1">Tuyến đường</span>
                <div className="flex items-center gap-2 text-gray-900 font-medium">
                  <MapPin className="w-4 h-4 text-primary" />
                  {booking.routeName}
                </div>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Chuyến xe</span>
                <div className="font-medium text-gray-900">{booking.tripCode}</div>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Khởi hành</span>
                <div className="flex items-center gap-2 text-gray-900 font-medium">
                  <Calendar className="w-4 h-4 text-primary" />
                  {new Date(booking.departureTime).toLocaleString('vi-VN')}
                </div>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Dự kiến đến</span>
                <div className="flex items-center gap-2 text-gray-900 font-medium">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {new Date(booking.estimatedArrivalTime).toLocaleString('vi-VN')}
                </div>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Xe</span>
                <div className="flex items-center gap-2 text-gray-900 font-medium">
                  <Bus className="w-4 h-4 text-primary" />
                  {booking.busName} ({booking.busLicensePlate})
                </div>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Tài xế</span>
                <div className="flex items-center gap-2 text-gray-900 font-medium">
                  <User className="w-4 h-4 text-primary" />
                  {booking.driverName}
                </div>
              </div>
            </div>
          </div>

          {/* Danh sách ghế */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
              Danh sách ghế ({booking.seats?.length || 0})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="p-3 font-semibold">Ghế</th>
                    <th className="p-3 font-semibold text-right">Giá tiền</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {booking.seats?.map(seat => (
                    <tr key={seat.id}>
                      <td className="p-3">
                        <span className="inline-block bg-blue-50 text-blue-700 px-2 py-1 rounded font-medium">
                          {seat.seatNumber}
                        </span>
                      </td>
                      <td className="p-3 text-right font-medium text-gray-900">
                        {formatCurrency(seat.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Vé đã phát hành */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center justify-between">
              <span>Vé đã phát hành ({tickets.length})</span>
              {ticketsLoading && (
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              )}
            </h2>

            {booking.status !== 'PAID' ? (
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-sm text-gray-500 text-center">
                Vé sẽ được phát hành sau khi booking được thanh toán.
              </div>
            ) : ticketsLoading && tickets.length === 0 ? (
              <div className="flex items-center justify-center py-8 gap-2 text-sm text-gray-500">
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Đang tải danh sách vé...</span>
              </div>
            ) : tickets.length === 0 ? (
              <div className="bg-gray-50 border border-gray-100 p-6 rounded-lg text-center space-y-4">
                <p className="text-sm text-gray-500 font-medium">
                  Booking đã thanh toán nhưng chưa có vé được phát hành.
                </p>
                <button
                  onClick={handleGenerateTickets}
                  disabled={actionLoading}
                  className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {actionLoading ? 'Đang phát hành...' : 'Phát hành lại vé'}
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-500">
                  <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                    <tr>
                      <th className="p-3 font-semibold">Mã vé</th>
                      <th className="p-3 font-semibold text-center">Ghế</th>
                      <th className="p-3 font-semibold">Hành khách</th>
                      <th className="p-3 font-semibold text-center">Trạng thái</th>
                      <th className="p-3 font-semibold text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-900 font-medium">
                    {tickets.map(ticket => (
                      <tr key={ticket.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-3 font-mono text-primary font-bold">{ticket.code}</td>
                        <td className="p-3 text-center">
                          <span className="inline-block bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold text-xs">
                            {ticket.seatNumber}
                          </span>
                        </td>
                        <td className="p-3 font-medium">{ticket.passengerName}</td>
                        <td className="p-3 text-center">
                          {ticket.status === 'ISSUED' && (
                            <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                              Đã phát hành
                            </span>
                          )}
                          {ticket.status === 'CHECKED_IN' && (
                            <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                              Đã check-in
                            </span>
                          )}
                          {ticket.status === 'CANCELLED' && (
                            <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                              Đã hủy
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-center">
                          <Link 
                            to={`/internal/admin/tickets/${ticket.id}`}
                            className="inline-block text-primary hover:underline font-bold text-xs"
                          >
                            Xem vé
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          
          {/* Thông tin khách hàng */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Khách hàng</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <div className="text-sm text-gray-500">Họ và tên</div>
                  <div className="font-medium text-gray-900">{booking.customerName}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <div className="text-sm text-gray-500">Số điện thoại</div>
                  <div className="font-medium text-gray-900">{booking.customerPhone || 'Không cung cấp'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="font-medium text-gray-900">{booking.customerEmail || 'Không cung cấp'}</div>
                </div>
              </div>
            </div>
            
            {booking.note && (
              <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="block text-xs text-gray-500 mb-1 uppercase tracking-wide font-semibold">Ghi chú:</span>
                <p className="text-sm text-gray-700">{booking.note}</p>
              </div>
            )}
          </div>

          {/* Tóm tắt thanh toán */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Thanh toán</h2>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Số lượng ghế</span>
                <span>x {booking.seats?.length || 0}</span>
              </div>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Trạng thái</span>
                <span className="font-semibold text-gray-800">
                  {booking.status === 'PENDING_PAYMENT' ? 'Chờ thanh toán' : booking.status === 'PAID' ? 'Đã thanh toán' : booking.status === 'CANCELLED' ? 'Đã hủy' : 'Đã hết hạn'}
                </span>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
              <span className="font-bold text-gray-800">Tổng tiền</span>
              <span className="text-2xl font-bold text-red-600">{formatCurrency(booking.totalAmount)}</span>
            </div>
          </div>

          {/* Lịch sử thanh toán */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center justify-between">
              <span>Lịch sử thanh toán</span>
              {paymentsLoading && (
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              )}
            </h2>

            {paymentsLoading && payments.length === 0 ? (
              <div className="flex items-center justify-center py-4 gap-2 text-xs text-gray-500">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Đang tải...</span>
              </div>
            ) : payments.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-4">Chưa có giao dịch thanh toán</p>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {(() => {
                  const sorted = [...payments].sort((a, b) => {
                    const timeA1 = a.paidAt ? new Date(a.paidAt).getTime() : 0;
                    const timeB1 = b.paidAt ? new Date(b.paidAt).getTime() : 0;
                    if (timeB1 !== timeA1) {
                      return timeB1 - timeA1;
                    }
                    const timeA2 = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                    const timeB2 = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                    return timeB2 - timeA2;
                  });
                  return sorted.map((payment) => (
                    <div key={payment.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex flex-col gap-1 text-xs">
                      <div className="flex justify-between items-center">
                        <Link 
                          to={`/internal/admin/payments/${payment.id}`}
                          className="font-bold text-primary hover:underline font-mono"
                        >
                          {payment.code}
                        </Link>
                        <span className="font-bold text-red-600">
                          {formatCurrency(payment.amount)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-gray-500 mt-1">
                        <span>
                          Mẫu: <span className="font-semibold text-gray-700">
                            {payment.method === 'CASH' ? 'Tiền mặt' : payment.method === 'BANK_TRANSFER' ? 'Chuyển khoản' : 'VNPay'}
                          </span>
                        </span>
                        <span>
                          {payment.status === 'SUCCESS' && (
                            <span className="px-1.5 py-0.5 bg-green-100 text-green-800 rounded font-semibold text-[10px]">
                              Thành công
                            </span>
                          )}
                          {payment.status === 'PENDING' && (
                            <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-800 rounded font-semibold text-[10px]">
                              Chờ xử lý
                            </span>
                          )}
                          {payment.status === 'FAILED' && (
                            <span className="px-1.5 py-0.5 bg-red-100 text-red-800 rounded font-semibold text-[10px]">
                              Thất bại
                            </span>
                          )}
                          {payment.status === 'CANCELLED' && (
                            <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded font-semibold text-[10px]">
                              Đã hủy
                            </span>
                          )}
                        </span>
                      </div>
                      {payment.paidAt && (
                        <div className="text-[10px] text-gray-400 mt-0.5 text-right">
                          {new Date(payment.paidAt).toLocaleString('vi-VN')}
                        </div>
                      )}
                    </div>
                  ));
                })()}
              </div>
            )}
          </div>
          
        </div>
      </div>

      {/* "Xác nhận thanh toán tại quầy" Modal */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden border border-gray-100 transform scale-100 transition-all">
            {/* Modal Header */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                <span>Xác nhận thanh toán tại quầy</span>
              </h3>
              <button 
                onClick={() => setIsPaymentModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors text-xl font-semibold"
                disabled={submitLoading}
              >
                &times;
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleConfirmCounterPayment}>
              <div className="p-6 space-y-4 text-sm">
                
                {/* Amount field - readonly */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                    Số tiền thanh toán (VND)
                  </label>
                  <input
                    type="text"
                    value={formatCurrency(booking.totalAmount)}
                    readOnly
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 font-bold text-lg text-red-600 focus:outline-none"
                  />
                </div>

                {/* Method selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Phương thức thanh toán <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border font-medium cursor-pointer transition-all ${
                      paymentMethod === 'CASH' 
                        ? 'border-primary bg-primary/5 text-primary font-bold shadow-sm' 
                        : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                    }`}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="CASH" 
                        checked={paymentMethod === 'CASH'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="sr-only"
                        disabled={submitLoading}
                      />
                      <span>Tiền mặt</span>
                    </label>

                    <label className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border font-medium cursor-pointer transition-all ${
                      paymentMethod === 'BANK_TRANSFER' 
                        ? 'border-primary bg-primary/5 text-primary font-bold shadow-sm' 
                        : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                    }`}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="BANK_TRANSFER" 
                        checked={paymentMethod === 'BANK_TRANSFER'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="sr-only"
                        disabled={submitLoading}
                      />
                      <span>Chuyển khoản</span>
                    </label>
                  </div>
                </div>

                {/* Transaction ref code */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                    <span>Mã giao dịch (Mã tham chiếu)</span>
                    {paymentMethod === 'BANK_TRANSFER' && <span className="text-primary text-[10px] lowercase font-semibold font-sans">Khuyên dùng</span>}
                  </label>
                  <input
                    type="text"
                    placeholder={paymentMethod === 'BANK_TRANSFER' ? "Ví dụ: FT261947262" : "Không bắt buộc"}
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-colors text-sm"
                    disabled={submitLoading}
                  />
                  {paymentMethod === 'BANK_TRANSFER' && (
                    <p className="text-[11px] text-gray-500 mt-1 font-medium leading-relaxed">
                      💡 Khuyến nghị nhập mã giao dịch khi thanh toán chuyển khoản.
                    </p>
                  )}
                </div>

                {/* Note */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                    Ghi chú nội bộ
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Nhập ghi chú giao dịch nếu có..."
                    value={paymentNote}
                    onChange={(e) => setPaymentNote(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-colors text-sm resize-none"
                    disabled={submitLoading}
                  ></textarea>
                </div>

              </div>

              {/* Modal Actions */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 text-sm">
                <button
                  type="button"
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  disabled={submitLoading}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition-colors flex items-center gap-2 shadow-md"
                  disabled={submitLoading}
                >
                  {submitLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Đang xử lý...</span>
                    </>
                  ) : (
                    <span>Xác nhận</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default BookingDetailPage;
