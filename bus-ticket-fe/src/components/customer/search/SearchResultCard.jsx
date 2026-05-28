import { ArrowRight, Armchair, Bus, Clock3, MapPin, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BUS_TYPE_LABELS = {
  SEAT_16: 'Xe ghế ngồi 16 chỗ',
  SEAT_29: 'Xe ghế ngồi 29 chỗ',
  SEAT_45: 'Xe ghế ngồi 45 chỗ',
  SLEEPER_34: 'Xe giường nằm 34 chỗ',
  SLEEPER_40: 'Xe giường nằm 40 chỗ',
  VIP_22: 'Xe VIP 22 chỗ',
};

const SearchResultCard = ({ trip }) => {
  const navigate = useNavigate();
  const safeTrip = trip || {};
  const canBook = Boolean(safeTrip.allowBooking) && safeTrip.tripId;
  const availableSeats = Number.isFinite(Number(safeTrip.availableSeats)) ? Number(safeTrip.availableSeats) : 0;

  const handleSelectSeat = () => {
    if (safeTrip.tripId) {
      navigate(`/customer/seats/${safeTrip.tripId}`, { state: { trip: safeTrip } });
    }
  };

  const formatTime = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '--:--';
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Chưa có ngày';
    return date.toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit' });
  };

  const formatCurrency = (amount) => {
    const value = Number(amount) || 0;
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const formatDuration = (minutes) => {
    const value = Number(minutes);
    if (!Number.isFinite(value) || value <= 0) return 'Đang cập nhật';
    const hours = Math.floor(value / 60);
    const mins = value % 60;
    return `${hours}h${mins > 0 ? ` ${mins}m` : ''}`;
  };

  const busTypeLabel = BUS_TYPE_LABELS[safeTrip.busType] || 'Xe khách';

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
      <div className="flex flex-col gap-0 lg:flex-row lg:items-stretch">
        <div className="flex-1 p-5 md:p-6 lg:border-r lg:border-gray-100">
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#0A2E6D] uppercase tracking-wide">
              <Bus className="h-3.5 w-3.5" />
              {busTypeLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-[11px] font-bold text-green-700 uppercase tracking-wide">
              <ShieldCheck className="h-3.5 w-3.5" />
              Bảo mật
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-[100px_1fr]">
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#0A2E6D]">{formatTime(safeTrip.departureTime)}</p>
              <p className="mt-1 text-xs font-semibold text-gray-400">{formatDate(safeTrip.departureTime)}</p>
            </div>

            <div className="relative pl-6">
              <div className="absolute left-0 top-1.5 flex flex-col items-center bottom-1.5">
                <span className="h-3 w-3 rounded-full border-[3px] border-[#0A2E6D] bg-white z-10" />
                <span className="flex-1 w-[2px] bg-gray-200 my-1" />
                <span className="h-3 w-3 rounded-full border-[3px] border-[#C96B3B] bg-white z-10" />
              </div>

              <div className="flex flex-col justify-between h-full gap-5">
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">{safeTrip.departureStationName || 'Điểm đi'}</p>
                  <p className="text-xs font-medium text-gray-500 mt-1">{safeTrip.routeName || safeTrip.tripCode || 'Đang cập nhật'}</p>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-semibold text-gray-400 bg-gray-50 w-fit px-3 py-1 rounded-full border border-gray-100">
                  <Clock3 className="h-3 w-3 text-gray-400" />
                  <span>{formatDuration(safeTrip.durationMinutes)}</span>
                  <ArrowRight className="h-3 w-3 text-gray-300" />
                  <span>Đến {formatTime(safeTrip.estimatedArrivalTime)}</span>
                </div>

                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">{safeTrip.arrivalStationName || 'Điểm đến'}</p>
                  <p className="text-xs font-medium text-gray-500 mt-1">Xe: {safeTrip.busName || 'Đang cập nhật'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 bg-gray-50/50 p-5 md:p-6 lg:w-[280px]">
          <div className="flex flex-col items-end text-right">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#0A2E6D]">
              <Armchair className="h-3.5 w-3.5" />
              Còn {availableSeats} chỗ
            </div>
            <p className="text-3xl font-extrabold text-[#C96B3B]">{formatCurrency(safeTrip.ticketPrice)}</p>
          </div>

          <button
            type="button"
            onClick={handleSelectSeat}
            disabled={!canBook}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all ${
              canBook
                ? 'bg-[#C96B3B] text-white hover:bg-[#b05b31] shadow-md hover:shadow-lg active:scale-[0.98]'
                : 'cursor-not-allowed bg-gray-200 text-gray-400'
            }`}
          >
            {canBook ? 'Chọn chỗ' : 'Hết chỗ'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default SearchResultCard;
