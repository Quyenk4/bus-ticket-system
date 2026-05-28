import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Ticket as TicketIcon, 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronRight, 
  AlertTriangle,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import customerTicketApi from '../../api/customerTicketApi';
import { toast } from 'react-hot-toast';

const CustomerTicketListPage = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();

  const fetchTickets = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await customerTicketApi.getMyTickets();
      
      // Standardized API unwrapping: extremely resilient
      let ticketData = [];
      if (Array.isArray(response)) {
        ticketData = response;
      } else if (response && Array.isArray(response.data)) {
        ticketData = response.data;
      } else if (response && response.data && Array.isArray(response.data.data)) {
        ticketData = response.data.data;
      }
      
      setTickets(ticketData);
    } catch (error) {
      console.error('Failed to fetch tickets:', error);
      setErrorMsg(error?.message || 'Không thể tải lịch sử vé. Vui lòng thử lại sau.');
      toast.error('Lỗi khi tải danh sách vé.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const formatDateTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const time = date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false });
    const day = date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    return { time, day };
  };

  const now = new Date();

  const getFilteredTickets = () => {
    return tickets.filter(ticket => {
      const departureDate = new Date(ticket.departureTime);
      const isCancelled = ticket.ticketStatus === 'CANCELLED';
      const isCheckedIn = ticket.ticketStatus === 'CHECKED_IN';
      const isFuture = departureDate > now;

      if (activeTab === 'upcoming') {
        return isFuture && !isCancelled;
      }
      if (activeTab === 'used') {
        return isCheckedIn || (!isFuture && !isCancelled);
      }
      if (activeTab === 'cancelled') {
        return isCancelled;
      }
      return true; // 'all'
    });
  };

  const filteredTickets = getFilteredTickets();

  const getStatusBadge = (status, departureTime) => {
    const isFuture = new Date(departureTime) > now;
    
    if (status === 'CANCELLED') {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-600 border border-red-100">
          Đã hủy
        </span>
      );
    }
    if (status === 'CHECKED_IN') {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-100">
          Đã lên xe
        </span>
      );
    }
    // ISSUED
    if (isFuture) {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-primary-light text-primary border border-primary/20">
          Sắp đi
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600 border border-gray-200">
          Hoàn thành
        </span>
      );
    }
  };

  const tabs = [
    { id: 'all', label: 'Tất cả' },
    { id: 'upcoming', label: 'Sắp đi' },
    { id: 'used', label: 'Đã đi' },
    { id: 'cancelled', label: 'Đã hủy' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4 border-b border-gray-100 pb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Vé của tôi</h1>
          <p className="text-gray-500 mt-1.5 text-sm font-medium">Lịch sử di chuyển và thông tin e-ticket của bạn</p>
        </div>
        <Link 
          to="/customer/search"
          className="inline-flex items-center justify-center bg-secondary hover:bg-secondary-dark text-white font-bold px-6 py-3 rounded-2xl transition-all shadow-md shadow-secondary/20 hover:shadow-lg hover:shadow-secondary/30 transform hover:-translate-y-0.5"
        >
          Tìm chuyến mới
        </Link>
      </div>

      {/* Error state */}
      {errorMsg && (
        <div className="bg-red-50 border border-red-100 rounded-3xl p-6 mb-8 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-500">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-gray-950">Không thể tải thông tin vé</h4>
            <p className="text-sm text-red-700">{errorMsg}</p>
          </div>
          <button 
            onClick={fetchTickets}
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-bold px-4 py-2 border border-gray-300 rounded-xl transition-all text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Thử lại
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-150 p-1.5 rounded-2xl mb-8 max-w-md shadow-inner border border-gray-100">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full py-3 text-xs md:text-sm font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-primary shadow-md shadow-gray-200/50'
                : 'text-gray-500 hover:text-gray-800 hover:bg-white/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Loading Skeleton state */}
      {loading ? (
        <div className="space-y-5">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4 animate-pulse">
              <div className="flex justify-between items-center">
                <div className="w-24 h-5 bg-gray-200 rounded-lg"></div>
                <div className="w-16 h-5 bg-gray-200 rounded-full"></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-2xl"></div>
                <div className="space-y-2 flex-grow">
                  <div className="w-1/2 h-5 bg-gray-200 rounded-md"></div>
                  <div className="w-1/3 h-4 bg-gray-200 rounded-md"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredTickets.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-lg shadow-gray-100/50 space-y-5 max-w-lg mx-auto">
          <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto text-primary">
            <TicketIcon className="w-10 h-10" />
          </div>
          <div className="max-w-xs mx-auto space-y-2">
            <h3 className="text-xl font-bold text-gray-900">Chưa có chuyến vé nào</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {activeTab === 'all' && 'Bạn chưa từng đặt mua vé xe trực tuyến trên hệ thống.'}
              {activeTab === 'upcoming' && 'Hành trình sắp đi của bạn hiện đang trống.'}
              {activeTab === 'used' && 'Danh sách hành trình đã đi hiện tại trống.'}
              {activeTab === 'cancelled' && 'Bạn chưa có giao dịch hủy vé nào.'}
            </p>
          </div>
          <div className="pt-2">
            <Link 
              to="/customer/search"
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white font-extrabold px-6 py-3 rounded-2xl transition-all shadow-md"
            >
              Tìm chuyến xe ngay <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        /* Actual Ticket List Cards */
        <div className="space-y-5">
          {filteredTickets.map((ticket) => {
            const { time, day } = formatDateTime(ticket.departureTime);
            return (
              <div 
                key={ticket.ticketId}
                className="bg-white border border-gray-100/80 rounded-3xl shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-350 overflow-hidden group flex flex-col md:flex-row relative"
              >
                {/* Decorative Ticket Circles (authentic e-ticket look) */}
                <div className="hidden md:block absolute left-[-9px] top-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-gray-50 rounded-full border-r border-gray-100/80 z-10"></div>
                <div className="hidden md:block absolute right-[-9px] top-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-gray-50 rounded-full border-l border-gray-100/80 z-10"></div>

                {/* Primary Card Elements */}
                <div className="p-6 md:p-8 flex-grow flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  
                  {/* Left block: Date/Time & Destination */}
                  <div className="space-y-3.5 flex-grow">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-black text-primary bg-primary-light border border-primary/10 px-2.5 py-1 rounded-lg tracking-wider font-mono">
                        {ticket.ticketCode}
                      </span>
                      {getStatusBadge(ticket.ticketStatus, ticket.departureTime)}
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-center bg-primary-light rounded-2xl p-3 min-w-[76px] border border-primary/5">
                        <span className="block text-2xl font-black text-primary leading-none">{time}</span>
                        <span className="block text-[10px] text-primary/70 font-extrabold mt-1">{day}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-extrabold text-gray-900 text-base md:text-lg">{ticket.departureStationName}</span>
                          <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
                          <span className="font-extrabold text-gray-900 text-base md:text-lg">{ticket.arrivalStationName}</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-500 flex items-center gap-1">
                          Tuyến: {ticket.routeName}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Shabby dashed separator for mobile */}
                  <div className="w-full border-t border-dashed border-gray-150 md:hidden my-0.5"></div>

                  {/* Right block: Seats, Value & Redirection CTA */}
                  <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-4">
                    <div className="md:text-right space-y-1">
                      <div className="text-xs font-bold text-gray-500">
                        Ghế: <span className="text-sm font-extrabold text-gray-950 bg-gray-100 px-2 py-0.5 rounded-lg border border-gray-200">{ticket.seatNumber}</span>
                      </div>
                      <div className="text-lg font-black text-secondary">
                        {formatCurrency(ticket.price)}
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(`/customer/me/tickets/${ticket.ticketId}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-black text-primary bg-primary-light hover:bg-primary hover:text-white px-5 py-3 rounded-2xl transition-all duration-300 cursor-pointer shadow-sm shadow-primary/5"
                    >
                      Xem chi tiết <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default CustomerTicketListPage;
