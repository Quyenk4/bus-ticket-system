import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  QrCode, 
  Camera, 
  CameraOff, 
  CheckCircle, 
  XCircle, 
  ArrowRight,
  RefreshCw,
  User,
  MapPin,
  Bus,
  Calendar,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import checkInApi from '../../../api/checkInApi';

const CheckInScannerPage = () => {
  const html5QrcodeRef = useRef(null);
  const manualInputRef = useRef(null);
  const manualCardRef = useRef(null);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [isScanningLocked, setIsScanningLocked] = useState(false);
  const [qrPayload, setQrPayload] = useState('');
  const [manualCode, setManualCode] = useState('');
  const [urlHelperMessage, setUrlHelperMessage] = useState('');

  // Loading States
  const [previewLoading, setPreviewLoading] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  // Data & Error States
  const [previewData, setPreviewData] = useState(null);
  const [previewError, setPreviewError] = useState('');
  const [resultState, setResultState] = useState(null); // { success: boolean, data?: any, message: string }

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (html5QrcodeRef.current && html5QrcodeRef.current.isScanning) {
        html5QrcodeRef.current.stop().catch(err => {

        });
      }
    };
  }, []);

  // Parse ticketCode query param on mount
  useEffect(() => {
    const ticketCodeParam = searchParams.get('ticketCode');
    if (ticketCodeParam) {
      const cleanCode = ticketCodeParam.trim().toUpperCase();
      setManualCode(cleanCode);
      setUrlHelperMessage('Đã nhận mã vé từ trang chi tiết. Kiểm tra thông tin trước khi xác nhận.');
      
      // Auto focus manual input and smoothly scroll to the manual card
      setTimeout(() => {
        if (manualInputRef.current) {
          manualInputRef.current.focus();
        }
        if (manualCardRef.current) {
          manualCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }, [searchParams]);

  const startScanner = async () => {
    setCameraError('');
    setResultState(null);
    setPreviewData(null);
    setPreviewError('');
    setIsScanningLocked(false);
    
    try {
      if (!html5QrcodeRef.current) {
        html5QrcodeRef.current = new Html5Qrcode("qr-reader");
      }
      
      setCameraActive(true);
      await html5QrcodeRef.current.start(
        { facingMode: "environment" }, // Prefer rear/back camera
        {
          fps: 10,
          qrbox: { width: 250, height: 250 }
        },
        (decodedText) => {
          handleQrCodeScanned(decodedText);
        },
        () => {
          // Silent frame errors
        }
      );
    } catch (err) {

      setCameraActive(false);
      const errMsg = err.message || String(err);
      if (errMsg.includes("NotAllowedError") || errMsg.includes("Permission denied")) {
        setCameraError("Không thể truy cập camera. Vui lòng cấp quyền camera hoặc nhập mã vé thủ công.");
      } else if (errMsg.includes("NotFoundError") || errMsg.includes("Requested device not found")) {
        setCameraError("Thiết bị không có camera khả dụng. Vui lòng nhập mã vé thủ công.");
      } else {
        setCameraError("Không thể mở camera. Vui lòng thử lại hoặc nhập mã vé thủ công.");
      }
    }
  };

  const stopScanner = async () => {
    if (html5QrcodeRef.current && html5QrcodeRef.current.isScanning) {
      try {
        await html5QrcodeRef.current.stop();
      } catch (err) {

      }
    }
    setCameraActive(false);
  };

  const handleQrCodeScanned = async (payload) => {
    if (isScanningLocked) return;
    setIsScanningLocked(true);

    // Stop scanning immediately to prevent multiple preview calls
    await stopScanner();
    setQrPayload(payload);
    await handlePreview(payload);
  };

  const handlePreview = async (payload) => {
    setPreviewLoading(true);
    setPreviewError('');
    setPreviewData(null);
    setResultState(null);
    
    try {
      const res = await checkInApi.previewByQrPayload({ qrPayload: payload });
      setPreviewData(res);
    } catch (err) {

      setPreviewError(err.message || 'Mã QR không hợp lệ hoặc vé không tồn tại.');
      setResultState({
        success: false,
        message: err.message || 'Mã QR không hợp lệ hoặc không tìm thấy vé.'
      });
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleConfirmQr = async () => {
    if (!qrPayload) return;
    setConfirmLoading(true);
    try {
      const res = await checkInApi.confirmByQrPayload({ qrPayload });
      setResultState({
        success: true,
        data: res,
        message: res.message || 'Soát vé thành công!'
      });
      setPreviewData(null);
    } catch (err) {

      setResultState({
        success: false,
        message: err.message || 'Soát vé thất bại. Vui lòng thử lại.'
      });
      setPreviewData(null);
    } finally {
      setConfirmLoading(false);
    }
  };

  const handleConfirmManual = async () => {
    if (!manualCode.trim()) return;
    const cleanCode = manualCode.trim().toUpperCase();
    setConfirmLoading(true);
    setResultState(null);
    setPreviewData(null);
    setPreviewError('');
    
    try {
      const res = await checkInApi.confirmByTicketCode({ ticketCode: cleanCode });
      setResultState({
        success: true,
        data: res,
        message: res.message || 'Soát vé thành công!'
      });
      setManualCode('');
      setUrlHelperMessage('');
    } catch (err) {

      setResultState({
        success: false,
        message: err.message || 'Soát vé thất bại. Vui lòng thử lại.'
      });
    } finally {
      setConfirmLoading(false);
    }
  };

  const handleScanNext = async () => {
    setSearchParams({}); // URL Cleanup - clears ticketCode query param
    setPreviewData(null);
    setResultState(null);
    setQrPayload('');
    setManualCode('');
    setUrlHelperMessage('');
    setPreviewError('');
    setIsScanningLocked(false);
    await startScanner();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 px-4 md:px-0">
      
      {/* Header instructions */}
      <div className="border-b border-gray-100 pb-4">
        <h1 className="text-2xl font-black text-gray-800 flex items-center gap-2">
          <QrCode className="w-7 h-7 text-primary" />
          Soát Vé Xe khách
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Quét mã QR trên vé xe của hành khách hoặc nhập mã vé thủ công để thực hiện soát vé lên xe.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Scanner Camera and Manual Entry */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Card: Quét mã QR */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              Quét mã QR bằng Camera
            </h2>
            
            {/* Viewport reader */}
            <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-square max-w-sm mx-auto flex flex-col items-center justify-center border border-gray-800 shadow-inner">
              <div id="qr-reader" className="w-full h-full"></div>
              
              {!cameraActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-gray-400 space-y-3 bg-gray-950/80">
                  <QrCode className="w-16 h-16 text-gray-700 animate-pulse" />
                  <span className="text-xs">Camera chưa khởi chạy. Vui lòng bấm Bật Camera để bắt đầu quét.</span>
                </div>
              )}
            </div>

            {/* Error alerts */}
            {cameraError && (
              <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl flex items-start gap-3 border border-yellow-200 text-xs leading-relaxed">
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-yellow-600 mt-0.5" />
                <span>{cameraError}</span>
              </div>
            )}

            {/* Camera controls */}
            <div className="flex gap-3 justify-center">
              {!cameraActive ? (
                <button
                  onClick={startScanner}
                  disabled={previewLoading || confirmLoading}
                  className="flex items-center justify-center gap-2 w-full max-w-xs px-6 py-3 bg-primary text-white hover:bg-primary-dark rounded-xl font-bold transition-all text-sm min-h-[48px] shadow"
                >
                  <Camera className="w-4 h-4" />
                  Bật Camera quét mã
                </button>
              ) : (
                <button
                  onClick={stopScanner}
                  className="flex items-center justify-center gap-2 w-full max-w-xs px-6 py-3 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-xl font-bold transition-all text-sm min-h-[48px]"
                >
                  <CameraOff className="w-4 h-4" />
                  Tắt Camera
                </button>
              )}
            </div>
          </div>

          {/* Card: Nhập mã thủ công */}
          <div ref={manualCardRef} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-800">Soát vé thủ công</h2>
            
            {urlHelperMessage && (
              <div className="bg-blue-50 text-blue-800 p-4 rounded-xl flex items-start gap-3 border border-blue-100 text-xs leading-relaxed animate-fade-in">
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-blue-600 mt-0.5" />
                <span>{urlHelperMessage}</span>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Nhập mã vé xe</label>
                <input
                  ref={manualInputRef}
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                  placeholder="Ví dụ: TICKET-20260522-0005"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-mono focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all text-gray-800"
                  disabled={previewLoading || confirmLoading}
                />
              </div>
              <button
                onClick={handleConfirmManual}
                disabled={!manualCode.trim() || previewLoading || confirmLoading}
                className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-secondary text-primary-dark hover:bg-secondary-dark rounded-xl font-bold transition-all text-sm min-h-[48px] shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {confirmLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
                Xác nhận check-in bằng mã vé
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Preview & Result screens */}
        <div className="lg:col-span-6">
          
          {/* Dynamic Result State Banner (Success/Failed) */}
          {resultState && (
            <div className={`p-6 rounded-2xl border shadow-sm text-center space-y-6 ${
              resultState.success 
                ? 'bg-green-50 border-green-200 text-green-900 animate-fade-in' 
                : 'bg-red-50 border-red-200 text-red-900'
            }`}>
              {resultState.success ? (
                <>
                  <div className="flex flex-col items-center space-y-2">
                    <CheckCircle className="w-16 h-16 text-green-600 animate-bounce-short" />
                    <h3 className="text-xl font-black text-green-800">SOÁT VÉ THÀNH CÔNG!</h3>
                    <p className="text-sm text-green-700 font-medium">Hành khách đã đủ điều kiện lên xe.</p>
                  </div>
                  
                  {resultState.data && (
                    <div className="bg-white rounded-xl p-4 border border-green-100 text-left space-y-3 shadow-inner">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="block text-xs text-gray-400 uppercase font-semibold">Mã vé xe:</span>
                          <span className="font-mono font-bold text-gray-800">{resultState.data.ticketCode}</span>
                        </div>
                        <div>
                          <span className="block text-xs text-gray-400 uppercase font-semibold">Vị trí ghế ngồi:</span>
                          <span className="text-2xl font-black text-blue-700">{resultState.data.seatNumber}</span>
                        </div>
                      </div>
                      <div className="border-t border-gray-100 pt-3">
                        <span className="block text-xs text-gray-400 uppercase font-semibold">Tên hành khách:</span>
                        <span className="font-bold text-gray-800 text-base">{resultState.data.passengerName}</span>
                      </div>
                      <div className="border-t border-gray-100 pt-3 grid grid-cols-2 gap-3 text-xs text-gray-600">
                        <div>
                          <span className="block text-gray-400 font-semibold uppercase">Chuyến xe:</span>
                          <span className="font-bold font-mono">{resultState.data.tripCode}</span>
                        </div>
                        <div>
                          <span className="block text-gray-400 font-semibold uppercase">Tuyến đường:</span>
                          <span className="font-bold">{resultState.data.routeName}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center space-y-3 py-4">
                  <XCircle className="w-16 h-16 text-red-600" />
                  <h3 className="text-xl font-black text-red-800">SOÁT VÉ THẤT BẠI</h3>
                  <div className="bg-white text-red-700 rounded-xl p-4 border border-red-100 text-sm font-semibold max-w-sm w-full shadow-inner leading-relaxed">
                    {resultState.message}
                  </div>
                </div>
              )}

              {/* Quick continuous boarding flow restart button */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleScanNext}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary text-white hover:bg-primary-dark rounded-xl font-black transition-all text-base min-h-[48px] shadow-md"
                >
                  <RefreshCw className="w-5 h-5" />
                  Quét vé tiếp theo
                </button>
                
                {resultState.success && resultState.data?.ticketId && (
                  <button
                    onClick={() => navigate(`/internal/admin/tickets/${resultState.data.ticketId}`)}
                    className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl font-black transition-all text-base min-h-[48px] shadow-sm"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Quay lại chi tiết vé
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Loading Preview Spinner */}
          {previewLoading && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center flex flex-col items-center justify-center space-y-4">
              <RefreshCw className="w-10 h-10 text-primary animate-spin" />
              <p className="text-sm text-gray-500 font-medium animate-pulse">Đang nạp dữ liệu vé xe hành khách...</p>
            </div>
          )}

          {/* Preview Details Card */}
          {previewData && !resultState && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col min-h-[420px] justify-between">
              
              {/* Card top details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="text-lg font-bold text-gray-800">Thông tin vé đọc trước</h3>
                  <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold">Đã phát hành</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Mã vé xe</span>
                    <span className="font-mono font-bold text-gray-800 text-sm">{previewData.ticketCode}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Vị trí ghế ngồi</span>
                    <span className="text-3xl font-black text-blue-700 leading-none">{previewData.seatNumber}</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-800">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="font-bold">{previewData.passengerName}</span>
                    <span className="text-gray-400">|</span>
                    <span className="text-gray-500 font-mono text-xs">{previewData.passengerPhone || 'Không cung cấp'}</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 space-y-3 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <div>
                      <span className="font-semibold text-gray-400 uppercase mr-1">Tuyến đường:</span>
                      <span className="font-bold text-gray-800">{previewData.routeName}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bus className="w-4 h-4 text-gray-400" />
                    <div>
                      <span className="font-semibold text-gray-400 uppercase mr-1">Mã chuyến:</span>
                      <span className="font-bold text-gray-800 font-mono">{previewData.tripCode}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div>
                      <span className="font-semibold text-gray-400 uppercase mr-1">Khởi hành:</span>
                      <span className="font-bold text-primary">{new Date(previewData.departureTime).toLocaleString('vi-VN')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Confirm check-in button container (Sticky on mobile, bottom of card on desktop) */}
              <div className="bg-gray-50 p-4 border-t border-gray-200 md:relative fixed bottom-0 left-0 right-0 z-30 shadow-lg md:shadow-none">
                <button
                  onClick={handleConfirmQr}
                  disabled={confirmLoading}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-black transition-all text-base min-h-[48px] shadow-md"
                >
                  {confirmLoading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <CheckCircle className="w-5 h-5" />
                  )}
                  Xác nhận check-in
                </button>
              </div>
            </div>
          )}

          {/* Empty Instruction Slate */}
          {!previewData && !resultState && !previewLoading && (
            <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-300 p-12 text-center flex flex-col items-center justify-center space-y-4 max-w-md mx-auto">
              <QrCode className="w-16 h-16 text-gray-300" />
              <h3 className="font-bold text-gray-600 text-base">Chưa có vé được quét</h3>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                Bật camera quét mã QR trên vé hoặc nhập mã vé thủ công để tải thông tin và thực hiện soát vé.
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* Visual spacer on mobile for the fixed sticky confirm button */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
};

export default CheckInScannerPage;
