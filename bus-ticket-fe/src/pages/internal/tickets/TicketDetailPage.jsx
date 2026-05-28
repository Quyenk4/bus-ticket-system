import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Bus, 
  Calendar, 
  User, 
  Phone, 
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  Printer,
  QrCode,
  CreditCard,
  Ticket,
  HelpCircle
} from 'lucide-react';
import ticketApi from '../../../api/ticketApi';
import { QRCode } from 'react-qr-code';
import { formatCurrency } from '../../../utils/formatters';

const TicketDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const fetchTicket = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await ticketApi.getTicketById(id);
      if (res && res.id) {
        setTicket(res);
      }
    } catch (err) {

      setError(err.response?.data?.message || err.message || 'Tải chi tiết vé xe thất bại');
    } finally {
      setLoading(false);
    }
  };


  const handleCancel = async () => {
    if (actionLoading) return;
    if (!window.confirm('Bạn có chắc muốn hủy vé này không?')) return;

    setActionLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await ticketApi.cancelTicket(id);
      if (res && res.id) {
        setSuccess('Hủy vé thành công!');
        setTicket(res);
      }
    } catch (err) {

      let errorMsg = err.message || 'Hủy vé thất bại';
      
      const backendMessage = err.data?.message || '';
      if (backendMessage.includes('TICKET_CANNOT_CANCEL') || backendMessage.includes('Chỉ có thể hủy vé ở trạng thái mới phát hành')) {
        errorMsg = 'Chỉ có thể hủy vé ở trạng thái đã phát hành.';
      } else if (err.data && err.data.message) {
        errorMsg = err.data.message;
      }
      
      setError(errorMsg);
    } finally {
      setActionLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center gap-4 animate-pulse">
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          <div className="space-y-2">
            <div className="h-6 bg-gray-200 rounded w-48"></div>
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-64 animate-pulse"></div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-64 animate-pulse"></div>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-48 animate-pulse"></div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-48 animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !ticket) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-xl text-center max-w-lg mx-auto mt-10">
        <AlertCircle className="w-12 h-12 mx-auto mb-3" />
        <h2 className="text-lg font-bold">Lỗi tải dữ liệu</h2>
        <p className="mt-2">{error}</p>
        <button
          onClick={() => navigate('/internal/admin/tickets')}
          className="mt-4 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg transition-colors font-semibold"
        >
          Quay lại danh sách vé
        </button>
      </div>
    );
  }

  if (!ticket) return null;

  const isIssued = ticket.status === 'ISSUED';
  const isCheckedIn = ticket.status === 'CHECKED_IN';
  const isCancelled = ticket.status === 'CANCELLED';

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'ISSUED':
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold shadow-sm">Đã phát hành</span>;
      case 'CHECKED_IN':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold shadow-sm">Đã check-in</span>;
      case 'CANCELLED':
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold shadow-sm">Đã hủy</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold shadow-sm">{status}</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Dynamic Print CSS */}
      <style>{`
        @media print {
          /* Hide absolute administrative elements */
          body * {
            visibility: hidden;
          }
          /* Only display the designated ticket print container */
          #physical-printable-ticket, #physical-printable-ticket * {
            visibility: visible;
          }
          #physical-printable-ticket {
            position: absolute;
            left: 50%;
            top: 5%;
            transform: translateX(-50%);
            width: 90%;
            max-width: 420px;
            display: block !important;
            border: 2px dashed #4b5563 !important;
            padding: 1.5rem !important;
            background: white !important;
            color: black !important;
          }
        }
        
        /* QR Code size rules for different screen types */
        .qr-code-wrapper {
          width: 180px;
          height: 180px;
        }
        @media (max-width: 640px) {
          .qr-code-wrapper {
            width: 140px;
            height: 140px;
          }
        }
        
        /* Physical Printable Ticket QR wrapper */
        .qr-code-wrapper-print {
          width: 220px;
          height: 220px;
        }
      `}</style>

      {/* Main Layout Area - no-print classes */}
      <div className="no-print space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/internal/admin/tickets')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors border border-gray-200 bg-white"
              title="Quay lại danh sách"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                Chi tiết Vé: <span className="font-mono text-primary">{ticket.code}</span>
                {renderStatusBadge(ticket.status)}
              </h1>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-4">
                <span>Tạo vé: {new Date(ticket.issuedAt).toLocaleString('vi-VN')}</span>
              </p>
            </div>
          </div>

          {/* Action Operations Control Area */}
          <div className="flex items-center gap-3">
            {isIssued && (
              <button
                onClick={() => navigate(`/internal/check-in?ticketCode=${ticket.code}`)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition-all text-sm shadow-md"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Check-in vé</span>
              </button>
            )}

            {isCheckedIn && (
              <button
                disabled
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-400 rounded-lg font-bold text-sm cursor-not-allowed border border-gray-300"
                title="Vé đã được check-in trước đó"
              >
                <CheckCircle className="w-4 h-4 text-gray-400" />
                <span>Đã check-in</span>
              </button>
            )}

            {isCancelled && (
              <button
                disabled
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-400 rounded-lg font-bold text-sm cursor-not-allowed border border-gray-300"
                title="Vé đã bị hủy và không thể check-in"
              >
                <XCircle className="w-4 h-4 text-gray-400" />
                <span>Vé đã hủy</span>
              </button>
            )}

            <button
              onClick={handleCancel}
              disabled={!isIssued || actionLoading}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 text-red-600 rounded-lg font-bold hover:bg-red-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow"
              title={!isIssued ? 'Chỉ hủy được vé mới phát hành' : ''}
            >
              <XCircle className="w-4 h-4" />
              <span>Hủy vé</span>
            </button>

            <button
              onClick={handlePrint}
              disabled={actionLoading}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-all text-sm shadow"
            >
              <Printer className="w-4 h-4 text-gray-500" />
              <span>In vé</span>
            </button>
          </div>
        </div>

        {/* Alerts & Messages Banner */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-start gap-3 border border-red-100">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="bg-green-50 text-green-700 p-4 rounded-lg flex items-start gap-3 border border-green-100 animate-fade-in">
            <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* Helper informational Warning about cancellation refund rules */}
        {isIssued && (
          <div className="bg-yellow-50 text-yellow-800 p-4 rounded-lg flex items-start gap-3 border border-yellow-200 text-sm">
            <HelpCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">Thông tin hủy vé:</span>
              <span>Hủy vé chỉ cập nhật trạng thái vé. Hoàn tiền không nằm trong phạm vi chức năng này.</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Main Cards Column */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Card 1: Thông tin chuyến xe */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Thông tin chuyến xe</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Tuyến đường</span>
                  <div className="flex items-center gap-2 text-gray-900 font-bold">
                    <MapPin className="w-4 h-4 text-primary" />
                    {ticket.routeName}
                  </div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Mã chuyến xe</span>
                  <div className="font-mono font-bold text-gray-900">{ticket.tripCode}</div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Thời gian khởi hành</span>
                  <div className="flex items-center gap-2 text-gray-900 font-bold text-lg text-primary">
                    <Calendar className="w-4 h-4" />
                    {new Date(ticket.departureTime).toLocaleString('vi-VN')}
                  </div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Thời gian dự kiến đến</span>
                  <div className="flex items-center gap-2 text-gray-900 font-semibold">
                    <Clock className="w-4 h-4 text-gray-400" />
                    {new Date(ticket.estimatedArrivalTime).toLocaleString('vi-VN')}
                  </div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Xe vận hành</span>
                  <div className="flex items-center gap-2 text-gray-900 font-medium">
                    <Bus className="w-4 h-4 text-primary" />
                    {ticket.busName} ({ticket.licensePlate})
                  </div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Tài xế lái chính</span>
                  <div className="flex items-center gap-2 text-gray-900 font-medium">
                    <User className="w-4 h-4 text-primary" />
                    {ticket.driverName}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Thông tin hành khách & ghế */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Thông tin hành khách</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Họ và tên hành khách</span>
                  <div className="flex items-center gap-2 text-gray-900 font-bold">
                    <User className="w-4 h-4 text-gray-400" />
                    {ticket.passengerName}
                  </div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Số điện thoại liên lạc</span>
                  <div className="flex items-center gap-2 text-gray-900 font-medium">
                    <Phone className="w-4 h-4 text-gray-400" />
                    {ticket.passengerPhone || 'Không cung cấp'}
                  </div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Vị trí ghế đặt</span>
                  <div className="text-2xl font-black text-blue-700">
                    {ticket.seatNumber}
                  </div>
                </div>
                <div>
                  <span className="block text-sm text-gray-500 mb-1">Giá vé thanh toán</span>
                  <div className="text-2xl font-black text-red-600">
                    {formatCurrency(ticket.price)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sub-Cards Column */}
          <div className="space-y-6">
            
            {/* Card 3: Mã QR Dữ Liệu Vé Xe */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
              <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 text-left">Mã QR điện tử (QR Code)</h2>
              
              {ticket.qrCode ? (
                <div className="flex flex-col items-center justify-center mb-4">
                  <div className="bg-white p-4 rounded-xl border shadow-sm qr-code-wrapper flex items-center justify-center">
                    <QRCode
                      value={ticket.qrCode}
                      size={180}
                      level="M"
                      style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                    />
                  </div>
                </div>
              ) : (
                <div className="w-[180px] h-[180px] mx-auto bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center p-3 relative shadow-inner mb-4 text-gray-400 font-semibold text-xs">
                  Chưa có dữ liệu QR
                </div>
              )}

              <div className="text-left space-y-2">
                <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Chuỗi dữ liệu QR Payload:</span>
                <div className="font-mono text-xs break-all bg-gray-100 rounded-md p-2 text-gray-600 border border-gray-200 leading-relaxed shadow-sm">
                  {ticket.qrCode || 'Chưa có dữ liệu QR'}
                </div>
              </div>
            </div>

            {/* Card 4: Thông tin Booking liên quan */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Thông tin đặt vé (Booking)</h2>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Mã Booking:</span>
                  <Link 
                    to={`/internal/admin/bookings/${ticket.bookingId}`}
                    className="font-mono font-bold text-primary hover:underline hover:text-primary-dark"
                  >
                    {ticket.bookingCode}
                  </Link>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Mã tham chiếu:</span>
                  <span className="font-mono text-gray-600 text-xs truncate max-w-[150px]" title={ticket.bookingId}>
                    {ticket.bookingId}
                  </span>
                </div>
                {ticket.checkedInAt && (
                  <div className="flex justify-between items-center text-xs p-2 bg-green-50 text-green-800 border border-green-100 rounded">
                    <span>Thời gian Check-in:</span>
                    <span className="font-bold">{new Date(ticket.checkedInAt).toLocaleString('vi-VN')}</span>
                  </div>
                )}
                {ticket.cancelledAt && (
                  <div className="flex justify-between items-center text-xs p-2 bg-red-50 text-red-800 border border-red-100 rounded">
                    <span>Thời gian Hủy vé:</span>
                    <span className="font-bold">{new Date(ticket.cancelledAt).toLocaleString('vi-VN')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 
        ==================================================
        PHYSICAL PRINT TICKET CONTAINER (Hidden on Screen, Visible on Print)
        ==================================================
      */}
      <div id="physical-printable-ticket" className="hidden border-2 border-dashed border-gray-800 p-6 bg-white max-w-sm mx-auto text-black font-sans leading-relaxed">
        
        {/* Company Header Logo Placeholder */}
        <div className="text-center space-y-1 mb-4">
          <div className="font-black tracking-widest text-lg border-b-2 border-black pb-1">QUYỀN CHUYÊN BUS</div>
          <span className="text-[10px] tracking-widest uppercase font-semibold text-gray-500">HỆ THỐNG VÉ XE ĐIỆN TỬ</span>
        </div>

        {/* Big emphasized title */}
        <div className="text-center font-bold tracking-widest uppercase text-xl my-3">
          VÉ XE ĐIỆN TỬ
        </div>

        {/* Emphasized Seat Number & Ticket Code */}
        <div className="text-center border-t border-b border-dashed border-black py-3 my-2 grid grid-cols-2">
          <div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">SỐ GHẾ</div>
            <div className="text-3xl font-black text-black tracking-tight">{ticket.seatNumber}</div>
          </div>
          <div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">MÃ VÉ XE</div>
            <div className="text-xl font-bold font-mono text-black leading-9">{ticket.code}</div>
          </div>
        </div>

        {/* Emphasized departure time */}
        <div className="my-2 border-b border-dashed border-black pb-3">
          <div className="text-[10px] text-gray-500 font-semibold uppercase">GIỜ KHỞI HÀNH</div>
          <div className="text-lg font-black text-black">
            {new Date(ticket.departureTime).toLocaleString('vi-VN')}
          </div>
        </div>

        {/* Passenger details & route details */}
        <div className="space-y-2 text-xs py-1">
          <div>
            <span className="font-bold text-gray-500 uppercase text-[9px] block">TUYẾN ĐƯỜNG:</span>
            <span className="font-bold text-black text-sm">{ticket.routeName}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">HÀNH KHÁCH:</span>
              <span className="font-bold text-black">{ticket.passengerName}</span>
            </div>
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">ĐIỆN THOẠI:</span>
              <span className="font-semibold text-black">{ticket.passengerPhone || 'N/A'}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">XE & BIỂN SỐ:</span>
              <span className="font-semibold text-black">{ticket.busName} ({ticket.licensePlate})</span>
            </div>
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">TÀI XẾ:</span>
              <span className="font-semibold text-black">{ticket.driverName}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-dashed border-black pt-2 mt-2">
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">MÃ ĐẶT VÉ (BOOKING):</span>
              <span className="font-mono font-semibold text-black">{ticket.bookingCode}</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-gray-500 uppercase text-[9px] block">GIÁ VÉ:</span>
              <span className="font-black text-black text-sm">{formatCurrency(ticket.price)}</span>
            </div>
          </div>
        </div>

        {/* QR Code Payload text segment at bottom */}
        <div className="border-t border-dashed border-black pt-3 mt-3 text-center space-y-2">
          {ticket.qrCode ? (
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-4 rounded-xl border shadow-sm qr-code-wrapper-print flex items-center justify-center mx-auto">
                <QRCode
                  value={ticket.qrCode}
                  size={220}
                  level="M"
                  style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                />
              </div>
            </div>
          ) : (
            <div className="text-xs text-gray-500 font-semibold my-2">
              Chưa có dữ liệu QR
            </div>
          )}
          <div className="text-[8px] font-mono text-gray-600 break-all leading-normal">
            {ticket.qrCode || 'Chưa có dữ liệu QR'}
          </div>
          <div className="text-[8px] text-gray-400 font-medium">
            © CÔNG TY VẬN TẢI HÀNH KHÁCH QUYỀN CHUYÊN
          </div>
        </div>

      </div>
    </div>
  );
};

export default TicketDetailPage;
