import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchTripBox from '../../components/customer/SearchTripBox';
import FeaturedRouteCard from '../../components/customer/FeaturedRouteCard';
import BookingTimeline from '../../components/customer/BookingTimeline';
import CustomerReviewCard from '../../components/customer/CustomerReviewCard';
import { ShieldCheck, Map, CreditCard, Ticket, CheckCircle2, ChevronRight, Bus } from 'lucide-react';
import logo from '../../assets/logo.png';

const CustomerHomePage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredRoutes = [
    { from: 'Huế', to: 'Hà Nội', duration: '12h 30m', price: '450.000đ', isPopular: true, gradient: 'from-blue-900 to-indigo-700' },
    { from: 'Đà Nẵng', to: 'Huế', duration: '2h 15m', price: '120.000đ', isPopular: false, gradient: 'from-orange-500 to-yellow-500' },
    { from: 'TP.HCM', to: 'Đà Lạt', duration: '7h 00m', price: '320.000đ', isPopular: true, gradient: 'from-emerald-700 to-teal-500' },
    { from: 'TP.HCM', to: 'Nha Trang', duration: '9h 00m', price: '380.000đ', isPopular: false, gradient: 'from-sky-700 to-blue-500' },
  ];

  const features = [
    {
      icon: <Ticket className="w-10 h-10 text-primary" />,
      title: 'Đặt vé siêu tốc',
      description: 'Chỉ 30 giây để tìm chuyến, chọn ghế và hoàn tất đặt vé. Giao diện tối ưu, dễ sử dụng cho mọi lứa tuổi.'
    },
    {
      icon: <CreditCard className="w-10 h-10 text-secondary" />,
      title: 'Thanh toán VNPay',
      description: 'Hỗ trợ quét mã QR, thẻ ATM nội địa và quốc tế qua cổng thanh toán an toàn 100%.'
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-green-500" />,
      title: 'Vé QR điện tử',
      description: 'Không cần in vé giấy. Chỉ cần xuất trình mã QR trên điện thoại là có thể lên xe ngay lập tức.'
    },
    {
      icon: <Map className="w-10 h-10 text-blue-500" />,
      title: 'Đón trả tận nơi',
      description: 'Hệ thống bản đồ chỉ đường chi tiết. Hỗ trợ xe trung chuyển đón tận nhà trong nội thành.'
    }
  ];

  const reviews = [
    { name: 'Nguyễn Văn A', route: 'TP.HCM - Đà Lạt', review: 'Chất lượng xe tuyệt vời, sạch sẽ và đúng giờ. Bác tài cực kỳ thân thiện và cẩn thận.', rating: 5 },
    { name: 'Trần Thị B', route: 'Huế - Hà Nội', review: 'App đặt vé rất dễ dùng. Thanh toán qua VNPay xong có vé ngay, không sợ hết chỗ dịp Lễ.', rating: 5 },
    { name: 'Lê Hoàng C', route: 'Đà Nẵng - Huế', review: 'Giường nằm êm ái, wifi mạnh. Phục vụ nước suối và khăn lạnh miễn phí. Rất đáng tiền!', rating: 4 },
  ];

  return (
    <div className="w-full bg-white font-sans overflow-x-hidden">
      
      {/* Cinematic Hero Section */}
      <section className="relative min-h-[90vh] bg-slate-900 text-white flex flex-col items-center pt-28 pb-40 lg:pt-40 lg:pb-52 overflow-hidden px-4">
        
        {/* Background Gradients & Glows */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-slate-900 to-slate-900"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-primary/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30vw] h-[30vw] bg-blue-500/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>

        {/* Bus Silhouette Overlay (Optional subtle aesthetic) */}
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none translate-x-1/4 translate-y-1/4">
           <Bus className="w-[800px] h-[800px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center w-full">
          
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-sm font-bold tracking-wider">HỆ THỐNG ĐẶT VÉ 24/7</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
            Trải Nghiệm Hành Trình <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-300">
              Đẳng Cấp & Tiện Lợi
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100/80 max-w-2xl mb-8 font-medium leading-relaxed">
            Tìm chuyến xe, chọn vị trí ngồi yêu thích và thanh toán trực tuyến. 
            Nhận vé điện tử siêu tốc chỉ trong vòng chưa tới 2 phút.
          </p>

          <button 
            onClick={() => navigate('/customer/search')} 
            className="mb-12 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold px-8 py-4 rounded-2xl hover:from-yellow-350 hover:to-orange-450 transition-all shadow-lg hover:shadow-xl active:scale-95 text-base md:text-lg flex items-center gap-2 group cursor-pointer border-0"
          >
            <span>Xem tất cả chuyến xe</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Trust Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 w-full max-w-4xl opacity-90">
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-black text-white">100+</span>
              <span className="text-sm text-blue-200 font-medium">Tuyến xe</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-black text-white">10K+</span>
              <span className="text-sm text-blue-200 font-medium">Khách hàng</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-black text-white">500+</span>
              <span className="text-sm text-blue-200 font-medium">Chuyến mỗi ngày</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-black text-white">4.9/5</span>
              <span className="text-sm text-blue-200 font-medium">Đánh giá</span>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Search Box */}
      <section className="px-4 relative -mt-32 lg:-mt-24 z-20">
        <SearchTripBox />
      </section>

      {/* Featured Routes */}
      <section className="pt-32 pb-20 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Tuyến Đường Phổ Biến</h2>
              <p className="text-gray-500 font-medium text-lg">Khám phá các chặng đường được nhiều hành khách lựa chọn nhất.</p>
            </div>
            <button 
              onClick={() => navigate('/customer/search')}
              className="text-primary font-bold hover:text-primary-dark transition-colors flex items-center gap-1 group border-0 bg-transparent cursor-pointer"
            >
              Xem tất cả chuyến xe <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRoutes.map((route, idx) => (
              <FeaturedRouteCard key={idx} {...route} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Timeline Steps */}
      <BookingTimeline />

      {/* Why Choose Us */}
      <section className="py-24 bg-white px-4 relative overflow-hidden">
        {/* Soft blob background */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Tại Sao Chọn Quyền Bán Vé Xe?</h2>
            <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">Cam kết mang lại trải nghiệm dịch vụ vận tải hành khách số 1 Việt Nam.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Teaser Banners */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Map className="w-64 h-64" />
            </div>
            <div className="relative z-10 max-w-md">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full mb-6">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-xs font-bold tracking-wider">TÍNH NĂNG MỚI</span>
              </div>
              <h3 className="text-3xl font-black mb-6 leading-tight">Theo Dõi Lộ Trình<br/>Trực Tuyến</h3>
              <p className="text-blue-100/80 mb-8 font-medium leading-relaxed">
                Biết chính xác xe đang ở đâu trên bản đồ thực. Không còn cảnh đợi chờ mệt mỏi tại điểm đón.
              </p>
              <button 
                onClick={() => navigate('/customer/search')}
                className="bg-white text-blue-900 font-bold px-8 py-4 rounded-2xl hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl active:scale-95 border-0 cursor-pointer"
              >
                Khám phá bản đồ
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-400 to-yellow-500 rounded-[2.5rem] p-12 text-gray-900 relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <CreditCard className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10 max-w-md">
              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full mb-6">
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span className="text-xs font-bold tracking-wider text-white">AN TOÀN BẢO MẬT</span>
              </div>
              <h3 className="text-3xl font-black mb-6 leading-tight text-white">Thanh Toán VNPay<br/>Siêu Tốc</h3>
              <p className="text-orange-100 mb-8 font-medium leading-relaxed">
                Hỗ trợ thanh toán nhanh chóng bằng mã QR hoặc thẻ ngân hàng qua hệ thống VNPay Sandbox an toàn tuyệt đối.
              </p>
              <button 
                onClick={() => navigate('/customer/support')}
                className="bg-white text-orange-600 font-bold px-8 py-4 rounded-2xl hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl active:scale-95 border-0 cursor-pointer"
              >
                Tìm hiểu thêm
              </button>
            </div>
          </div>
          
        </div>

      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-blue-50/50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Khách Hàng Nói Gì?</h2>
            <p className="text-gray-500 font-medium text-lg">Hàng ngàn chuyến đi thành công mỗi ngày.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev, idx) => (
              <CustomerReviewCard key={idx} {...rev} />
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default CustomerHomePage;
