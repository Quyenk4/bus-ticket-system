import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { paymentApi } from '../../services/paymentApi';
import customerBookingApi from '../../api/customerBookingApi';
import { CheckCircle, XCircle, Loader2, ArrowLeft, Ticket, AlertTriangle, CreditCard } from 'lucide-react';
import { toast } from 'react-hot-toast';

const CustomerPaymentReturnPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [paymentData, setPaymentData] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const params = Object.fromEntries(searchParams.entries());

    if (Object.keys(params).length === 0) {
      setLoading(false);
      setErrorMsg("Không tìm thấy thông tin giao dịch.");
      return;
    }

    const verifyPayment = async () => {
      try {
        const data = await paymentApi.verifyVnpayReturn(params);
        setPaymentData(data);
      } catch (error) {
        console.error("Payment verification failed:", error);
        setErrorMsg(error?.message || error || "Lỗi xác thực thanh toán từ máy chủ.");
        toast.error("Không thể xác thực giao dịch.");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [location.search]);

  const handleRetryPayment = async () => {
    const bookingId = paymentData?.bookingId;
    if (!bookingId) {
      toast.error("Không tìm thấy thông tin đơn hàng để thanh toán lại.");
      return;
    }

    setRetrying(true);
    try {
      toast.loading("Đang khởi tạo lại liên kết thanh toán...", { id: "retry-toast" });
      const response = await customerBookingApi.createVnpayPayment({ bookingId });
      toast.dismiss("retry-toast");
      if (response && response.paymentUrl) {
        toast.success("Đang chuyển hướng sang cổng thanh toán VNPay...");
        window.location.href = response.paymentUrl;
      } else {
        throw new Error("Không nhận được phản hồi đường dẫn thanh toán từ cổng VNPay.");
      }
    } catch (error) {
      toast.dismiss("retry-toast");
      console.error("Payment retry failed:", error);
      toast.error(error?.message || "Tạo thanh toán lại thất bại. Vui lòng thử lại.");
    } finally {
      setRetrying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-slate-50/50 flex flex-col items-center justify-center space-y-4 px-4 font-sans">
        <div className="p-8 bg-white rounded-3xl shadow-xl border border-blue-50 flex flex-col items-center justify-center max-w-sm w-full py-12">
          <Loader2 className="w-12 h-12 text-[#0A2E6D] animate-spin mb-4" />
          <p className="text-slate-800 font-extrabold text-lg text-center">Đang xác thực giao dịch</p>
          <p className="text-slate-500 text-sm text-center mt-1">Vui lòng không đóng trình duyệt hoặc tải lại trang.</p>
        </div>
      </div>
    );
  }

  const isSuccess = paymentData?.status === 'SUCCESS' || paymentData?.success === true || paymentData?.responseCode === '00';

  return (
    <div className="min-h-[80vh] bg-slate-50/50 flex flex-col items-center justify-center p-4 py-16 w-full overflow-x-hidden font-sans">
      <div className="bg-white border border-blue-50 rounded-[32px] shadow-[0_20px_50px_rgba(8,112,184,0.06)] max-w-xl w-full p-6 md:p-10 text-center space-y-8 relative overflow-hidden">
        
        {/* Visual Gold/Blue Decorative Accent */}
        <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-blue-900 via-blue-700 to-amber-500"></div>

        {/* Status Icon */}
        <div className="flex justify-center pt-2">
          {isSuccess ? (
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-100 rounded-full blur-xl opacity-60 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center shadow-inner border border-emerald-100">
                <CheckCircle className="w-12 h-12 text-emerald-600" />
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute inset-0 bg-red-100 rounded-full blur-xl opacity-60 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-red-50 rounded-full flex items-center justify-center shadow-inner border border-red-100">
                <XCircle className="w-12 h-12 text-red-600" />
              </div>
            </div>
          )}
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h2 className={`text-2xl md:text-3xl font-black ${isSuccess ? 'text-slate-900' : 'text-red-600'}`}>
            {isSuccess ? "Thanh toán thành công!" : "Thanh toán chưa thành công"}
          </h2>
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
            {isSuccess ? "Giao dịch đã được xác nhận" : "Giao dịch thất bại"}
          </p>
        </div>

        {/* Details Card */}
        <div className="text-left bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-4">
          {isSuccess ? (
            <>
              <p className="text-slate-600 text-sm font-bold text-center leading-relaxed mb-4">
                Cảm ơn quý khách đã tin tưởng và chọn Quyền Chuyên Bán Vé Xe. <br className="hidden sm:block"/>
                Giao dịch của quý khách đã hoàn tất và vé đã được kích hoạt.
              </p>
              
              <div className="h-px bg-slate-200/80 my-2"></div>

              {paymentData.bookingCode && (
                <div className="flex justify-between items-center py-1">
                  <span className="text-sm font-medium text-slate-500">Mã đơn hàng</span>
                  <span className="text-sm font-extrabold text-slate-800 bg-blue-50 text-blue-800 px-3 py-1 rounded-xl border border-blue-100/50">
                    {paymentData.bookingCode}
                  </span>
                </div>
              )}
              {paymentData.code && (
                <div className="flex justify-between items-center py-1">
                  <span className="text-sm font-medium text-slate-500">Mã giao dịch</span>
                  <span className="text-sm font-bold text-slate-800">{paymentData.code}</span>
                </div>
              )}
              {paymentData.amount && (
                <div className="flex justify-between items-center py-1">
                  <span className="text-sm font-medium text-slate-500">Số tiền thanh toán</span>
                  <span className="text-lg font-black text-amber-600">
                    {Number(paymentData.amount).toLocaleString('vi-VN')} đ
                  </span>
                </div>
              )}
              {paymentData.transactionRef && (
                <div className="flex justify-between items-center py-1">
                  <span className="text-sm font-medium text-slate-500">Mã tham chiếu VNPay</span>
                  <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {paymentData.transactionRef}
                  </span>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-slate-600 text-sm font-bold text-center leading-relaxed mb-4">
                {errorMsg || paymentData?.note || "Rất tiếc, giao dịch của quý khách đã bị hủy hoặc xảy ra sự cố trong quá trình xử lý từ cổng thanh toán."}
              </p>
              
              <div className="h-px bg-slate-200/80 my-2"></div>

              {paymentData?.bookingCode && (
                <div className="flex justify-between items-center py-1">
                  <span className="text-sm font-medium text-slate-500">Mã đơn hàng</span>
                  <span className="text-sm font-extrabold text-slate-800 bg-slate-100 px-3 py-1 rounded-xl">
                    {paymentData.bookingCode}
                  </span>
                </div>
              )}
              
              <div className="flex items-start gap-2 bg-red-50/50 border border-red-100/50 p-3.5 rounded-2xl text-xs text-red-700 mt-2 font-medium">
                <AlertTriangle className="w-4.5 h-4.5 shrink-0 text-red-500 mt-0.5" />
                <span>Nếu tài khoản của quý khách đã bị trừ tiền, vui lòng liên hệ tổng đài hỗ trợ 1900 0000 để được xử lý hoàn tiền thủ công.</span>
              </div>
            </>
          )}
        </div>

        {/* Actions Button Grid */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          {isSuccess ? (
            <Link 
              to="/customer/me/tickets" 
              className="flex items-center justify-center gap-2 bg-[#0A2E6D] hover:bg-[#07214F] text-white px-8 py-3.5 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95 w-full sm:w-auto border-0 cursor-pointer"
            >
              <Ticket className="w-5 h-5" />
              Xem vé của tôi
            </Link>
          ) : (
            <>
              {paymentData?.bookingId && paymentData?.bookingStatus === 'PENDING_PAYMENT' ? (
                <button 
                  onClick={handleRetryPayment}
                  disabled={retrying}
                  className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-3.5 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95 w-full sm:w-auto border-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {retrying ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <CreditCard className="w-5 h-5" />
                  )}
                  Thanh toán lại
                </button>
              ) : null}
              <Link 
                to="/customer/search" 
                className={`flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95 w-full sm:w-auto border-0 cursor-pointer ${
                  paymentData?.bookingId && paymentData?.bookingStatus === 'PENDING_PAYMENT'
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    : 'bg-amber-500 hover:bg-amber-600 text-white'
                }`}
              >
                Tìm chuyến mới
              </Link>
            </>
          )}
          <Link 
            to="/customer" 
            className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 px-8 py-3.5 rounded-2xl font-bold transition-all active:scale-95 w-full sm:w-auto cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            Về trang chủ
          </Link>
        </div>

      </div>
    </div>
  );
};

export default CustomerPaymentReturnPage;
