import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, CheckCircle2, Calendar, TrendingUp, Search } from 'lucide-react';

const FeaturedRouteCard = ({ from, to, duration, price, gradient, isPopular }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    const params = new URLSearchParams();
    params.append('fromId', '');
    params.append('toId', '');
    params.append('from', from);
    params.append('to', to);
    params.append('date', tomorrowStr);
    params.append('passengers', '1');
    navigate(`/customer/search?${params.toString()}`);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-500 group flex flex-col h-full cursor-pointer hover:-translate-y-2 relative"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>

      {/* Premium Gradient Banner Section */}
      <div className="relative h-56 overflow-hidden">
        <div className={`w-full h-full bg-gradient-to-br ${gradient || 'from-blue-900 to-indigo-800'} transition-all duration-700 group-hover:scale-105`}></div>
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/10 to-transparent"></div>

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          {isPopular && (
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1.5 rounded-xl text-xs font-black shadow-lg uppercase tracking-wider transform -rotate-2">
              Hot
            </div>
          )}
          <div className="bg-black/40 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-xs font-bold border border-white/20 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {duration}
          </div>
        </div>

        {/* Route Titles over Image */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 text-white">
          <span className="text-xl font-black drop-shadow-md">{from}</span>
          <ArrowRight className="w-5 h-5 text-secondary drop-shadow-md" />
          <span className="text-xl font-black drop-shadow-md">{to}</span>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1 bg-white relative z-10">
        
        {/* Dynamic Route Features instead of fake amenities */}
        <div className="grid grid-cols-2 gap-2.5 mb-6 text-[11px] font-bold text-slate-650 select-none">
          <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-slate-50 border border-slate-100/80">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate">Tuyến phổ biến</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-slate-50 border border-slate-100/80">
            <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="truncate">Khởi hành mỗi ngày</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-slate-50 border border-slate-100/80">
            <TrendingUp className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <span className="truncate">Giá từ {price}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-slate-50 border border-slate-100/80">
            <Search className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">Tìm chuyến phù hợp</span>
          </div>
        </div>
        
        <div className="mt-auto flex items-end justify-between border-t border-gray-100 pt-4">
          <div>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Giá chỉ từ</p>
            <p className="text-2xl font-black text-secondary drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">
              {price}
            </p>
          </div>
          <button className="bg-blue-50 text-primary font-black px-5 py-2.5 rounded-xl group-hover:bg-primary group-hover:text-white transition-all shadow-sm group-hover:shadow-md transform active:scale-95 text-sm flex items-center gap-1">
            Đặt vé
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedRouteCard;
