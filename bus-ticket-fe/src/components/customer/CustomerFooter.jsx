import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Share2, Mail, Phone, MapPin, ChevronRight, ShieldCheck } from 'lucide-react';
import logo from '../../assets/logo.png';

const CustomerFooter = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-8 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Intro */}
          <div className="space-y-6">
            <Link to="/customer" className="flex items-center gap-3 group inline-flex">
              <div className="bg-white p-2 rounded-xl shadow-md group-hover:shadow-lg transition-shadow">
                <img src={logo} alt="Quyền Chuyên Logo" className="h-10 w-auto object-contain" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">Quyền Chuyên <br/>Bán Vé Xe</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">
              Nền tảng đặt vé xe khách trực tuyến uy tín hàng đầu. Trải nghiệm hành trình an toàn, thoải mái và tiện lợi nhất cùng chúng tôi mỗi ngày.
            </p>
            <div className="flex gap-3">
              <a href="https://quyenchuyen.vn" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-lg text-slate-400">
                <Globe className="w-4 h-4" />
              </a>
              <a href="https://quyenchuyen.vn" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-lg text-slate-400">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="https://quyenchuyen.vn" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-lg text-slate-400">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              Liên hệ
              <div className="h-px bg-slate-700 flex-1 ml-4"></div>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span className="mt-1.5 text-slate-400 group-hover:text-slate-200 transition-colors">123 Đường Bến Xe, Phường Tân Phú, Quận 9, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3 text-sm group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors font-medium font-sans">1900 1234 <span className="text-xs text-slate-500">(1000đ/phút)</span></span>
              </li>
              <li className="flex items-center gap-3 text-sm group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors">support@quyenchuyen.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              Chính sách
              <div className="h-px bg-slate-700 flex-1 ml-4"></div>
            </h3>
            <ul className="space-y-3">
              {[
                'Điều khoản sử dụng',
                'Chính sách bảo mật',
                'Chính sách hủy vé',
                'Hướng dẫn thanh toán',
                'Quy định hành lý'
              ].map((item, idx) => (
                <li key={idx}>
                  <Link to="/customer/support" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-primary transition-colors" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* Trust & Newsletter */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              Hỗ trợ & Ưu đãi
              <div className="h-px bg-slate-700 flex-1 ml-4"></div>
            </h3>
            <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50">
              <div className="flex items-start gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-green-400 shrink-0" />
                <p className="text-sm text-slate-300 font-medium">Đăng ký để nhận ưu đãi đến 50% cho chuyến đi đầu tiên!</p>
              </div>
              <div className="flex group focus-within:ring-2 ring-primary rounded-xl overflow-hidden transition-shadow">
                <input 
                  type="email" 
                  placeholder="Email của bạn..." 
                  className="bg-slate-800 text-white px-4 py-3 w-full focus:outline-none text-sm border-none placeholder-slate-500"
                />
                <button className="bg-primary text-white px-4 py-3 font-bold hover:bg-primary-dark transition-colors text-sm shrink-0">
                  Đăng ký
                </button>
              </div>
            </div>
          </div>
          
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 font-medium text-center md:text-left">
            &copy; 2026 Quyền Chuyên Bán Vé Xe. Đã đăng ký bản quyền.
          </p>
          <div className="flex gap-6 items-center">
            <span className="text-sm font-bold text-white bg-slate-800 px-3 py-1 rounded-full cursor-pointer hover:bg-slate-700 transition-colors">VI</span>
            <span className="text-sm font-medium text-slate-500 hover:text-white cursor-pointer transition-colors">EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CustomerFooter;