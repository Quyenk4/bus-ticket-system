import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Bus, 
  CreditCard,
  Printer,
  ShieldCheck,
  AlertTriangle,
  Loader,
  RefreshCw,
  Search,
  Calendar,
  Ticket as TicketIcon
} from 'lucide-react';
import customerTicketApi from '../../api/customerTicketApi';
import { QRCode } from 'react-qr-code';
import { toast } from 'react-hot-toast';

const CustomerTicketDetailPage = () => {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const handleCancelConfirm = async () => {
    setCancelling(true);
    try {
      const response = await customerTicketApi.cancelTicket(ticketId);
      
      let message = "Hủy vé thành công!";
      if (response) {
        if (response.data && response.data.message) {
          message = response.data.message;
        } else if (response.message) {
          message = response.message;
        }
      }
      
      toast.success(message);
      setShowConfirmModal(false);
      setRetryCount(prev => prev + 1);
    } catch (error) {
      console.error("Cancellation failed:", error);
      const errorText = error?.response?.data?.message || error?.message || "Không thể hủy vé. Vui lòng thử lại sau.";
      toast.error(errorText);
    } finally {
      setCancelling(false);
    }
  };

  const fetchTicketDetail = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await customerTicketApi.getMyTicketDetail(ticketId);
      
      // Standardized API response unwrapping
      let detailData = null;
      if (response) {
        if (response.ticketId) {
          detailData = response;
        } else if (response.data) {
          detailData = response.data.data || response.data;
        }
      }
      
      if (!detailData) {
        throw new Error('Không tìm thấy thông tin chi tiết vé.');
      }
      
      setTicket(detailData);
    } catch (error) {
      console.error('Failed to fetch ticket detail:', error);
      if (error?.status === 403 || error?.response?.status === 403) {
        setErrorMsg('Bạn không có quyền truy cập thông tin vé xe này.');
      } else {
        setErrorMsg(error?.message || 'Lỗi kết nối máy chủ. Không thể tải thông tin vé.');
      }
      toast.error('Lỗi tải thông tin chi tiết vé.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicketDetail();
  }, [ticketId, retryCount]);

  const formatCurrency = (value) => {
    if (!value) return '';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const formatTimeOnly = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const formatDateOnly = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'CANCELLED':
        return { text: 'Đã hủy', className: 'bg-red-50 text-red-600 border-red-100' };
      case 'CHECKED_IN':
        return { text: 'Đã lên xe', className: 'bg-green-50 text-green-600 border-green-100' };
      default:
        return { text: 'Có hiệu lực', className: 'bg-blue-50 text-blue-700 border-blue-100' };
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <Loader className="w-10 h-10 text-primary animate-spin" />
        <p className="text-gray-500 font-medium">Đang tải thông tin vé điện tử...</p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="max-w-md mx-auto my-16 px-4">
        <div className="bg-white border border-red-100 rounded-3xl p-8 text-center shadow-xl space-y-6">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">Không tìm thấy vé</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{errorMsg}</p>
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <button 
              onClick={handleRetry}
              className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-extrabold py-3 rounded-2xl transition-all shadow-md gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Thử lại
            </button>
            <Link 
              to="/customer/me/tickets"
              className="w-full inline-flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold py-3 rounded-2xl transition-all border border-gray-200"
            >
              Quay lại vé của tôi
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!ticket) return null;

  const statusStyle = getStatusLabel(ticket.ticketStatus);
  const qrPayload = String(ticket.qrCodeData || ticket.ticketCode || ticket.bookingCode || "N/A").trim();
  const readableBusType = ticket.busType === 'VIP_22' ? 'Limousine 22 Phòng VIP' :
                          ticket.busType === 'SLEEPER_34' ? 'Giường nằm 34 Chỗ Cao Cấp' :
                          ticket.busType === 'SLEEPER_40' ? 'Giường nằm 40 Chỗ Tiêu Chuẩn' :
                          ticket.busType === 'SEAT_16' ? 'Ghế ngồi 16 Chỗ' :
                          ticket.busType === 'SEAT_29' ? 'Ghế ngồi 29 Chỗ' :
                          ticket.busType === 'SEAT_45' ? 'Ghế ngồi 45 Chỗ' :
                          ticket.busType || 'Đang cập nhật';

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 printing-container">
      
      {/* Dynamic print stylesheets inherited from Internal Ticket layout */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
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
            border: 2px dashed #00468B !important;
            padding: 1.5rem !important;
            background: white !important;
            color: black !important;
          }
        }
        
        .qr-code-wrapper-cus {
          width: 140px;
          height: 140px;
        }
      `}</style>
      
      {/* Back button & Action list - hidden in print */}
      <div className="flex justify-between items-center mb-6 no-print">
        <button 
          onClick={() => navigate('/customer/me/tickets')}
          className="inline-flex items-center text-sm font-bold text-gray-600 hover:text-gray-900 gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại vé của tôi
        </button>

        <div className="flex items-center gap-3">
          <Link 
            to="/customer/search"
            className="inline-flex items-center text-xs font-bold text-gray-700 bg-gray-150 hover:bg-gray-200 px-4 py-2.5 rounded-xl transition-all gap-1.5"
          >
            <Search className="w-4 h-4" /> Tìm chuyến mới
          </Link>
          <button 
            onClick={handlePrint}
            className="inline-flex items-center text-xs font-bold text-white bg-primary hover:bg-primary-dark px-4 py-2.5 rounded-xl transition-all shadow-sm gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> In vé / PDF
          </button>
          {ticket.ticketStatus === 'ISSUED' && ticket.paymentStatus === 'PAID' && (
            <div className="relative group">
              {ticket.cancellable ? (
                <button 
                  onClick={() => setShowConfirmModal(true)}
                  className="inline-flex items-center text-xs font-black text-red-600 bg-red-50 hover:bg-red-100 hover:border-red-300 border border-red-200 px-4 py-2.5 rounded-xl transition-all gap-1.5 cursor-pointer animate-pulse"
                >
                  Hủy vé
                </button>
              ) : (
                <>
                  <button 
                    disabled
                    className="inline-flex items-center text-xs font-black text-gray-400 bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl gap-1.5 cursor-not-allowed"
                  >
                    Hủy vé
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-64 bg-slate-900 text-white text-[10px] font-bold p-2.5 rounded-xl shadow-xl z-20 hidden group-hover:block transition-all border border-slate-800 leading-normal">
                    Không thể hủy vé sát giờ khởi hành (dưới 2 giờ).
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main E-Ticket Graphical Container - hidden in print */}
      <div className="bg-white border border-gray-100 rounded-3xl shadow-xl overflow-hidden relative flex flex-col no-print">
        
        {/* Ticket Header (Blue Brand Area) */}
        <div className="bg-gradient-to-r from-primary to-primary-dark p-8 text-white relative">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
            <div>
              <p className="text-primary-light/75 text-xs font-extrabold tracking-widest uppercase mb-1.5">Vé Xe Khách Điện Tử (E-Ticket)</p>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">{ticket.routeName || 'Chưa cập nhật tuyến'}</h2>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-xl border border-white/15 backdrop-blur-sm">
              <span className="text-xs font-bold text-primary-light">Mã vé:</span>
              <span className="font-mono font-black text-secondary tracking-wider">{ticket.ticketCode}</span>
            </div>
          </div>

          {/* Background Decorative Graphic */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-1/4 translate-x-1/8 z-0">
            <TicketIcon className="w-64 h-64" />
          </div>
        </div>

        {/* Dash tear boundary line with cutouts */}
        <div className="relative bg-white h-4 flex items-center justify-between px-6 z-10">
          {/* Left Cutout */}
          <div className="absolute left-[-10px] top-[-2px] w-5 h-8 bg-gray-50 rounded-r-full border-r border-y border-gray-100"></div>
          {/* Dash segment */}
          <div className="w-full border-t-2 border-dashed border-gray-200"></div>
          {/* Right Cutout */}
          <div className="absolute right-[-10px] top-[-2px] w-5 h-8 bg-gray-50 rounded-l-full border-l border-y border-gray-100"></div>
        </div>

        {/* Details Panel */}
        <div className="p-6 md:p-8 space-y-8 bg-white">
          
          {/* Upper Section: QR Check-in & Primary Station Route details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-gray-100 pb-8">
            
            {/* Real-time QR Code Canvas */}
            <div className="md:col-span-5 flex flex-col items-center justify-center text-center p-5 bg-gray-50/50 rounded-3xl border border-gray-100 max-w-[250px] mx-auto w-full">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100/60 flex items-center justify-center qr-code-wrapper-cus">
                {qrPayload && qrPayload !== "N/A" ? (
                  <QRCode 
                    value={qrPayload} 
                    size={140} 
                    level="M"
                    style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                  />
                ) : (
                  <div className="w-[140px] h-[140px] bg-gray-100 flex items-center justify-center rounded-xl text-gray-400 font-mono text-xs font-bold">
                    {ticket.ticketCode}
                  </div>
                )}
              </div>
              <p className="text-[10px] font-black text-gray-400 mt-3.5 uppercase tracking-widest">Quét mã soát vé</p>
              <div className="mt-2">
                <span className={`inline-flex items-center px-3.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${statusStyle.className}`}>
                  {statusStyle.text}
                </span>
              </div>
            </div>

            {/* Departure Timeline Details */}
            <div className="md:col-span-7 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Giờ khởi hành</span>
                  <div className="flex items-center gap-2 text-gray-800">
                    <Clock className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <span className="text-xl font-black block leading-none">
                        {formatTimeOnly(ticket.departureTime)}
                      </span>
                      <span className="text-xs text-gray-500 font-semibold mt-1 block">
                        {formatDateOnly(ticket.departureTime)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Giờ đến (dự kiến)</span>
                  <div className="flex items-center gap-2 text-gray-800">
                    <Clock className="w-5 h-5 text-gray-400 shrink-0" />
                    <div>
                      <span className="text-xl font-bold block leading-none">
                        {formatTimeOnly(ticket.estimatedArrivalTime)}
                      </span>
                      <span className="text-xs text-gray-500 font-semibold mt-1 block">
                        {formatDateOnly(ticket.estimatedArrivalTime)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Graphical Boarding Station Nodes */}
              <div className="space-y-4 pt-2">
                <div className="relative pl-6 border-l-2 border-primary-light space-y-6">
                  
                  {/* Pickup Station */}
                  <div className="relative">
                    <div className="absolute left-[-30px] top-0.5 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                    <h4 className="font-extrabold text-gray-900 text-sm leading-tight">Điểm đón lên xe</h4>
                    <p className="text-xs font-bold text-gray-700 mt-0.5">{ticket.departureStationName}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5 flex items-start gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                      <span>{ticket.pickupPointAddress || 'Địa chỉ đang cập nhật'}</span>
                    </p>
                  </div>

                  {/* Dropoff Station */}
                  <div className="relative">
                    <div className="absolute left-[-30px] top-0.5 w-4 h-4 rounded-full bg-secondary border-4 border-white shadow-sm"></div>
                    <h4 className="font-extrabold text-gray-900 text-sm leading-tight">Điểm trả khách</h4>
                    <p className="text-xs font-bold text-gray-700 mt-0.5">{ticket.arrivalStationName}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5 flex items-start gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                      <span>{ticket.dropoffPointAddress || 'Địa chỉ đang cập nhật'}</span>
                    </p>
                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* Middle Section: Passenger Information & Booking Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-gray-100 pb-8">
            
            {/* Passenger Segment */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                <User className="w-4 h-4" /> Thông tin hành khách
              </h3>
              <div className="bg-gray-50/50 rounded-3xl p-5 border border-gray-100 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Họ và tên:</span>
                  <span className="font-extrabold text-gray-900 text-sm">{ticket.passengerName || 'Đang cập nhật'}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Số điện thoại:</span>
                  <span className="font-extrabold text-gray-800 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" /> {ticket.passengerPhone || 'Chưa cung cấp'}
                  </span>
                </div>
                {ticket.passengerEmail && (
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 font-bold">Email liên lạc:</span>
                    <span className="font-bold text-gray-700 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" /> {ticket.passengerEmail}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Seat & Price Segment */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                <CreditCard className="w-4 h-4" /> Chi tiết đặt vé & Ghế
              </h3>
              <div className="bg-gray-50/50 rounded-3xl p-5 border border-gray-100 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Số ghế đặt:</span>
                  <span className="text-xs font-black text-primary bg-primary-light border border-primary/20 px-3 py-1 rounded-xl">
                    {ticket.seatNumber}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Giá vé:</span>
                  <span className="font-black text-secondary text-sm">{formatCurrency(ticket.price)}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Mã Booking:</span>
                  <span className="font-mono font-bold text-gray-600">{ticket.bookingCode}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Lower Section: Safe Assigned Vehicle & Safety Boarding Policy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Safe Assigned Vehicle Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                <Bus className="w-4 h-4" /> Thông tin phương tiện
              </h3>
              <div className="bg-gray-50/50 rounded-3xl p-5 border border-gray-100 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Dòng xe:</span>
                  <span className="font-extrabold text-gray-900">{readableBusType}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Biển số xe:</span>
                  <span className="font-extrabold text-gray-950 bg-gray-200/60 border border-gray-300/40 px-3 py-0.5 rounded-lg font-mono">
                    {ticket.licensePlate || 'Đang cập nhật'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold">Tài xế chuyến:</span>
                  <span className="font-extrabold text-gray-900">{ticket.driverName || 'Đang cập nhật'}</span>
                </div>
              </div>
            </div>

            {/* Note & Policy guidelines */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Hướng dẫn lên xe & An toàn
              </h3>
              <div className="bg-primary-light/35 rounded-3xl p-5 border border-primary/10 space-y-2.5 text-[11px] text-gray-600 leading-relaxed">
                <p className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></span>
                  <span>Vui lòng có mặt tại điểm đón trước thời gian khởi hành ít nhất <strong>15 phút</strong>.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></span>
                  <span>Xuất trình mã QR e-ticket trực tiếp trên điện thoại cho tài xế hoặc nhân viên soát vé khi lên xe khách.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></span>
                  <span>Không mang theo hàng cấm, vũ khí hoặc chất dễ gây cháy nổ lên xe khách.</span>
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 
        ========================================================================
        PHYSICAL PRINT TICKET CONTAINER (Hidden on Screen, Emphasized on Print)
        ========================================================================
      */}
      <div id="physical-printable-ticket" className="hidden border-2 border-dashed border-primary p-6 bg-white max-w-sm mx-auto text-black font-sans leading-relaxed">
        
        {/* Printable Ticket Header */}
        <div className="text-center space-y-1 mb-4">
          <div className="font-black tracking-widest text-lg border-b-2 border-primary pb-1 text-primary">QUYỀN CHUYÊN BUS</div>
          <span className="text-[10px] tracking-widest uppercase font-semibold text-gray-500">HỆ THỐNG VÉ XE ĐIỆN TỬ</span>
        </div>

        {/* Emphasized Printable Title */}
        <div className="text-center font-bold tracking-widest uppercase text-xl my-3">
          VÉ XE KHÁCH ĐIỆN TỬ
        </div>

        {/* Emphasized Seat & Code */}
        <div className="text-center border-t border-b border-dashed border-black py-3 my-2 grid grid-cols-2">
          <div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">SỐ GHẾ</div>
            <div className="text-3xl font-black text-primary tracking-tight">{ticket.seatNumber}</div>
          </div>
          <div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">MÃ VÉ XE</div>
            <div className="text-xl font-bold font-mono text-black leading-9">{ticket.ticketCode}</div>
          </div>
        </div>

        {/* Emphasized Departure Time */}
        <div className="my-2 border-b border-dashed border-black pb-3">
          <div className="text-[10px] text-gray-500 font-semibold uppercase">GIỜ KHỞI HÀNH</div>
          <div className="text-lg font-black text-black">
            {new Date(ticket.departureTime).toLocaleString('vi-VN')}
          </div>
        </div>

        {/* Safe Passenger & Route Details */}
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
              <span className="font-bold text-gray-500 uppercase text-[9px] block">DÒNG XE:</span>
              <span className="font-semibold text-black">{readableBusType}</span>
            </div>
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">BIỂN SỐ XE:</span>
              <span className="font-semibold text-black">{ticket.licensePlate || 'N/A'}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">TÀI XẾ:</span>
              <span className="font-semibold text-black">{ticket.driverName || 'N/A'}</span>
            </div>
            <div>
              <span className="font-bold text-gray-500 uppercase text-[9px] block">MÃ ĐẶT VÉ:</span>
              <span className="font-mono font-semibold text-black">{ticket.bookingCode}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 border-t border-dashed border-black pt-2 mt-2">
            <div className="text-right">
              <span className="font-bold text-gray-500 uppercase text-[9px] block">GIÁ VÉ THANH TOÁN:</span>
              <span className="font-black text-primary text-base">{formatCurrency(ticket.price)}</span>
            </div>
          </div>
        </div>

        {/* Printable Ticket QR Canvas */}
        <div className="border-t border-dashed border-black pt-3 mt-3 text-center space-y-2">
          {qrPayload && qrPayload !== "N/A" ? (
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-center mx-auto" style={{ width: '200px', height: '200px' }}>
                <QRCode
                  value={qrPayload}
                  size={168}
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
            {qrPayload}
          </div>
          <div className="text-[8px] text-gray-400 font-medium">
            © CÔNG TY VẬN TẢI HÀNH KHÁCH QUYỀN CHUYÊN
          </div>
        </div>

      </div>

      {/* Cancellation Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all duration-300 no-print">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-6 transform scale-100 transition-all duration-350">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
              <AlertTriangle className="w-8 h-8 animate-bounce" />
            </div>
            <div className="space-y-2.5 text-center">
              <h3 className="text-xl font-bold text-gray-900">Xác nhận hủy vé xe</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Bạn có chắc chắn muốn hủy vé xe này không? Yêu cầu hoàn tiền sẽ được hệ thống và nhân viên xử lý thủ công.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold py-3.5 rounded-2xl transition-all border border-gray-200 cursor-pointer text-center text-sm"
                disabled={cancelling}
              >
                Không, giữ lại
              </button>
              <button
                onClick={handleCancelConfirm}
                className="flex-1 inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 rounded-2xl transition-all shadow-md shadow-red-200/50 hover:shadow-lg hover:shadow-red-300/60 cursor-pointer text-sm gap-2"
                disabled={cancelling}
              >
                {cancelling ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" /> Đang xử lý...
                  </>
                ) : (
                  "Xác nhận hủy"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CustomerTicketDetailPage;
