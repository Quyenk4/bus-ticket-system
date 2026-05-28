import React from 'react';
import { Search, MapPin, CreditCard, Ticket } from 'lucide-react';

const BookingTimeline = () => {
  const steps = [
    {
      icon: <Search className="w-6 h-6 text-white" />,
      title: 'Tìm chuyến',
      desc: 'Chọn điểm đi, điểm đến và thời gian khởi hành mong muốn.',
      color: 'bg-blue-500'
    },
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      title: 'Chọn chỗ',
      desc: 'Lựa chọn vị trí ghế yêu thích một cách trực quan trên sơ đồ xe.',
      color: 'bg-indigo-500'
    },
    {
      icon: <CreditCard className="w-6 h-6 text-white" />,
      title: 'Thanh toán',
      desc: 'Thanh toán bảo mật qua VNPay Sandbox hỗ trợ đa dạng phương thức.',
      color: 'bg-purple-500'
    },
    {
      icon: <Ticket className="w-6 h-6 text-white" />,
      title: 'Nhận vé',
      desc: 'Vé điện tử kèm mã QR được gửi về Email. Sẵn sàng lên xe!',
      color: 'bg-green-500'
    }
  ];

  return (
    <section className="py-24 bg-gray-50 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">4 Bước Đơn Giản</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg">
            Hành trình của bạn bắt đầu chỉ với vài thao tác trực tuyến nhanh chóng. Tiết kiệm thời gian, không cần xếp hàng mua vé.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-100 via-indigo-200 to-green-100 -z-10 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="relative mb-8">
                  {/* Pulse Ring */}
                  <div className="absolute inset-0 bg-gray-200 rounded-full animate-ping opacity-20 group-hover:opacity-50 transition-opacity"></div>
                  
                  {/* Icon Circle */}
                  <div className={`w-24 h-24 ${step.color} rounded-3xl rotate-45 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 group-hover:shadow-2xl`}>
                    <div className="-rotate-45">
                      {step.icon}
                    </div>
                  </div>
                  
                  {/* Step Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-white text-gray-900 rounded-full font-black flex items-center justify-center shadow-md border border-gray-100">
                    {idx + 1}
                  </div>
                </div>
                
                <h3 className="text-xl font-black text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingTimeline;
