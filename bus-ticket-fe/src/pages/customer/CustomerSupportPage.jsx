import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Ticket as TicketIcon, 
  Home, 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare,
  Send,
  HelpCircle,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

const CustomerSupportPage = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const faqData = [
    {
      question: "Làm thế nào để đặt vé?",
      answer: "Để đặt vé trực tuyến trên Quyền Chuyên, bạn chỉ cần thực hiện 4 bước đơn giản: \n1. Truy cập trang Tìm chuyến, chọn điểm đi/điểm đến và ngày khởi hành.\n2. Chọn chuyến đi mong muốn từ danh sách và lựa chọn sơ đồ ghế còn trống.\n3. Điền đầy đủ thông tin hành khách liên hệ (Họ tên, SĐT, Email).\n4. Xác nhận đặt vé và thanh toán trực tuyến qua cổng VNPay an toàn."
    },
    {
      question: "Làm thế nào để thanh toán bằng VNPay?",
      answer: "Sau khi chọn ghế và điền thông tin, click 'Đặt vé và thanh toán'. Hệ thống sẽ tự động chuyển hướng bạn sang cổng thanh toán bảo mật của VNPay. Tại đây, bạn có thể thanh toán bằng 3 hình thức: quét mã QR qua ứng dụng Mobile Banking, thanh toán bằng thẻ ATM nội địa/tài khoản ngân hàng, hoặc thẻ thanh toán quốc tế Visa/MasterCard."
    },
    {
      question: "Thanh toán thành công thì xem vé ở đâu?",
      answer: "Sau khi thanh toán thành công qua VNPay, hệ thống sẽ tự động xuất vé điện tử (E-ticket). Bạn sẽ được chuyển hướng về trang 'Vé của tôi' tại địa chỉ /customer/me/tickets. Đồng thời, một email xác nhận kèm mã vé và chi tiết hành trình sẽ được gửi về email bạn đã cung cấp khi đặt vé."
    },
    {
      question: "Tôi cần có mặt trước giờ xe chạy bao lâu?",
      answer: "Quyền Chuyên khuyến nghị quý khách nên có mặt tại điểm đón hoặc bến xe khởi hành trước giờ xe chạy ít nhất 15-30 phút để làm thủ tục lên xe, ký gửi hành lý (nếu có) và ổn định vị trí ngồi."
    },
    {
      question: "Thanh toán thất bại thì làm gì?",
      answer: "Nếu giao dịch thanh toán bị thất bại hoặc bị hủy giữa chừng, vé của bạn sẽ không được phát hành và ghế sẽ được giải phóng sau 15 phút. Bạn vui lòng thực hiện lại các bước tìm chuyến và đặt vé mới. Nếu tài khoản đã bị trừ tiền nhưng chưa nhận được vé, hãy liên hệ Hotline 1900 0000 để được hỗ trợ kiểm tra đối soát ngay lập tức."
    },
    {
      question: "Tôi có thể hủy vé không?",
      answer: "Có. Bạn hoàn toàn có thể chủ động hủy vé trực tuyến trực tiếp tại trang chi tiết vé (/customer/me/tickets/{id}) tối thiểu 2 tiếng trước giờ xe khởi hành. Các yêu cầu hủy vé sát giờ (dưới 2 tiếng) sẽ không được chấp nhận trực tuyến theo đúng quy định an toàn hành trình."
    },
    {
      question: "Hủy vé có được hoàn tiền không?",
      answer: "Có. Khi bạn hủy vé trực tuyến thành công trước 2 tiếng, hệ thống sẽ ghi nhận trạng thái vé thành 'ĐÃ HỦY' và cập nhật thanh toán thành 'YÊU CẦU HOÀN TIỀN THỦ CÔNG'. Bộ phận chăm sóc khách hàng của Quyền Chuyên sẽ kiểm tra thông tin và tiến hành hoàn trả 100% tiền vé trực tiếp vào số tài khoản/thẻ ngân hàng của bạn trong vòng 24h - 48h làm việc."
    }
  ];

  const quickActions = [
    {
      title: "Tìm Chuyến Xe",
      desc: "Tìm lộ trình và chọn vị trí ghế phù hợp nhất",
      path: "/customer/search",
      icon: Search,
      color: "bg-blue-50 text-[#0A2E6D] hover:bg-blue-100/70"
    },
    {
      title: "Vé Của Tôi",
      desc: "Xem lịch sử đặt vé và kiểm tra E-Ticket QR",
      path: "/customer/me/tickets",
      icon: TicketIcon,
      color: "bg-amber-50 text-[#C96B3B] hover:bg-amber-100/70"
    },
    {
      title: "Về Trang Chủ",
      desc: "Quay về trang chủ và khám phá các tuyến đường hot",
      path: "/customer",
      icon: Home,
      color: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/70"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB] pb-16">
      
      {/* 1. Hero Section */}
      <section className="bg-[#0A2E6D] text-white py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#1349A6]/40 via-[#0A2E6D]/0 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10 space-y-4">
          <p className="text-[#FFD700] text-xs md:text-sm font-extrabold tracking-widest uppercase">
            Hỗ trợ khách hàng 24/7
          </p>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">
            Trung tâm hỗ trợ khách hàng
          </h1>
          <p className="max-w-2xl mx-auto text-sm md:text-base font-medium text-blue-100/80 leading-relaxed">
            Hướng dẫn đặt vé, thanh toán VNPay, xem vé điện tử và xử lý các vấn đề thường gặp một cách nhanh chóng nhất.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 mt-10 md:mt-12">
        
        {/* 3. Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <Link 
                key={idx}
                to={action.path}
                className={`flex items-start gap-4 p-6 rounded-[24px] border border-white bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group cursor-pointer`}
              >
                <div className={`p-4 rounded-2xl transition-colors ${action.color} shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-[#0A2E6D] group-hover:text-primary transition-colors">
                    {action.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed">
                    {action.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Two-Column Section: FAQs + Contact/Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 2. FAQ Accordion (Left Column: 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
                <HelpCircle className="w-6 h-6 text-[#C96B3B]" />
                <h2 className="text-xl font-extrabold text-[#0A2E6D]">Câu hỏi thường gặp</h2>
              </div>

              <div className="space-y-4">
                {faqData.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div 
                      key={idx}
                      className={`border rounded-2xl overflow-hidden transition-all ${
                        isOpen 
                          ? 'border-blue-100 bg-blue-50/10' 
                          : 'border-gray-100 hover:border-blue-100 hover:bg-gray-50/30'
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between p-4 md:p-5 text-left font-extrabold text-sm md:text-base text-gray-800 hover:text-primary transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                        )}
                      </button>

                      <div 
                        className={`transition-all duration-300 ease-in-out overflow-hidden ${
                          isOpen ? 'max-h-96 border-t border-gray-100' : 'max-h-0'
                        }`}
                      >
                        <div className="p-4 md:p-5 text-xs md:text-sm text-gray-600 font-medium whitespace-pre-line leading-relaxed">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contact info & Fake Support chat Box (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 4. Contact Section */}
            <div className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
                <ShieldCheck className="w-6 h-6 text-[#C96B3B]" />
                <h2 className="text-xl font-extrabold text-[#0A2E6D]">Thông tin liên hệ</h2>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-50 rounded-xl text-primary shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Tổng đài hỗ trợ</span>
                    <span className="text-lg font-black text-[#C96B3B]">1900 0000</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-50 rounded-xl text-primary shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Email liên hệ</span>
                    <span className="text-sm font-bold text-gray-700">support@quyenchuyen.vn</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-50 rounded-xl text-primary shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Thời gian làm việc</span>
                    <span className="text-sm font-bold text-gray-700">7:00 - 22:00 hàng ngày (kể cả Lễ, Tết)</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-50 rounded-xl text-primary shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Địa chỉ văn phòng</span>
                    <span className="text-sm font-bold text-gray-700">Quyền Chuyên Bán Vé Xe - Số 1, Đường Trung Tâm, TP. Hồ Chí Minh</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Fake Chat/Support Box UI */}
            <div className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm flex flex-col h-[380px]">
              
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-primary to-primary-dark px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white shadow-inner">
                      QC
                    </div>
                    <div className="absolute right-0 bottom-0 w-3 h-3 rounded-full bg-green-500 border-2 border-primary"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-extrabold text-white">Chat hỗ trợ</span>
                    <span className="text-[10px] text-green-200 font-bold uppercase tracking-wider">Trực tuyến</span>
                  </div>
                </div>
                <MessageSquare className="w-5 h-5 text-white/80" />
              </div>

              {/* Chat Messages Panel */}
              <div className="flex-1 bg-gray-50/50 p-5 space-y-4 overflow-y-auto">
                <div className="flex items-start gap-2.5 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold text-xs shrink-0 border shadow-sm">
                    QC
                  </div>
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none p-3.5 shadow-sm">
                    <p className="text-xs font-semibold text-gray-800 leading-relaxed">
                      Xin chào! Quyền Chuyên Bán Vé Xe có thể hỗ trợ gì cho bạn?
                    </p>
                    <span className="text-[9px] text-gray-400 font-semibold block mt-1">7:00</span>
                  </div>
                </div>
              </div>

              {/* Disabled Input Area */}
              <div className="border-t border-gray-100 p-4 bg-white space-y-2">
                <div className="relative flex items-center">
                  <input
                    disabled
                    type="text"
                    placeholder="Chức năng chat trực tuyến sẽ được phát triển sau."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-4 pr-12 text-xs font-bold text-gray-400 cursor-not-allowed outline-none select-none"
                  />
                  <button 
                    disabled 
                    className="absolute right-2 p-2 bg-gray-150 text-gray-400 rounded-lg cursor-not-allowed"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 justify-center">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">Hệ thống đang bảo trì khung chat trực tuyến</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CustomerSupportPage;
