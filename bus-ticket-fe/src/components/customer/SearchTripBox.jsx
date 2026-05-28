import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, Calendar, Users, Search, ArrowRightLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

const SearchTripBox = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const todayStr = new Date().toISOString().split('T')[0];
  const urlDate = searchParams.get('date') || '';
  const initialDate = urlDate && urlDate < todayStr ? todayStr : urlDate;

  const [formData, setFormData] = useState({
    from: searchParams.get('from') || '',
    to: searchParams.get('to') || '',
    date: initialDate || todayStr,
    passengers: searchParams.get('passengers') || 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSwap = () => {
    setFormData((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const fromVal = formData.from.trim();
    const toVal = formData.to.trim();

    if (!fromVal) {
      toast.error('Vui lòng nhập điểm đi.');
      return;
    }
    if (!toVal) {
      toast.error('Vui lòng nhập điểm đến.');
      return;
    }

    if (fromVal.toLowerCase() === toVal.toLowerCase()) {
      toast.error('Điểm đi và điểm đến không được trùng nhau.');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const selectedDate = formData.date;

    if (!selectedDate) {
      toast.error('Vui lòng chọn ngày đi.');
      return;
    }

    if (selectedDate < todayStr) {
      toast.error('Ngày đi không được ở trong quá khứ.');
      return;
    }

    const passengersNum = parseInt(formData.passengers, 10);
    if (isNaN(passengersNum) || passengersNum < 1) {
      toast.error('Số lượng hành khách phải tối thiểu là 1.');
      return;
    }

    const params = new URLSearchParams();
    params.append('fromId', '');
    params.append('toId', '');
    params.append('from', fromVal);
    params.append('to', toVal);
    params.append('date', selectedDate);
    params.append('passengers', passengersNum.toString());

    navigate(`/customer/search?${params.toString()}`);
  };

  const fieldClass =
    'h-[58px] flex items-center bg-white border border-blue-100 rounded-2xl shadow-sm overflow-hidden transition-all duration-300 group-hover:border-blue-300 group-focus-within:border-blue-600 group-focus-within:ring-4 group-focus-within:ring-blue-100';

  const labelClass =
    'block mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400 group-focus-within:text-blue-700';

  const inputClass =
    'w-full h-full bg-transparent text-[16px] font-bold text-slate-900 placeholder-slate-400 outline-none';

  return (
    <div className="relative z-30 w-full max-w-6xl mx-auto px-2">
      <div className="bg-white rounded-[28px] border border-blue-100 shadow-[0_18px_45px_rgba(15,23,42,0.16)] p-5 md:p-6">
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.15fr_1.15fr_1fr_1.05fr_1.1fr] gap-4 items-end"
        >
          <div className="relative group">
            <label className={labelClass}>Điểm đi</label>
            <div className={fieldClass}>
              <MapPin className="w-6 h-6 ml-4 mr-3 text-blue-700" />
              <input
                type="text"
                name="from"
                value={formData.from}
                onChange={handleChange}
                placeholder="Chọn điểm đi"
                className={`${inputClass} pr-4`}
              />
            </div>
          </div>

          <div className="relative group">
            <label className={labelClass}>Điểm đến</label>
            <div className={fieldClass}>
              <MapPin className="w-6 h-6 ml-4 mr-3 text-blue-700" />
              <input
                type="text"
                name="to"
                value={formData.to}
                onChange={handleChange}
                placeholder="Chọn điểm đến"
                className={`${inputClass} pr-4`}
              />
            </div>

            <button
              type="button"
              onClick={handleSwap}
              title="Đổi chiều"
              className="hidden lg:flex absolute -left-7 bottom-[7px] z-20 w-11 h-11 items-center justify-center rounded-full bg-white border border-blue-100 text-blue-700 shadow-lg hover:bg-blue-700 hover:text-white hover:rotate-180 transition-all duration-500"
            >
              <ArrowRightLeft className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            title="Đổi chiều"
            className="md:hidden w-11 h-11 mx-auto -my-1 flex items-center justify-center rounded-full bg-blue-700 text-white shadow-lg"
          >
            <ArrowRightLeft className="w-5 h-5 rotate-90" />
          </button>

          <div className="relative group">
            <label className={labelClass}>Ngày đi</label>
            <div className={fieldClass}>
              <Calendar className="w-6 h-6 ml-4 mr-3 text-blue-700" />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`${inputClass} pr-4 cursor-pointer`}
              />
            </div>
          </div>

          <div className="relative group">
            <label className={labelClass}>Số lượng</label>
            <div className={fieldClass}>
              <Users className="w-6 h-6 ml-4 mr-3 text-blue-700 shrink-0" />
              <select
                name="passengers"
                value={formData.passengers}
                onChange={handleChange}
                className="w-full h-full bg-transparent text-[16px] font-bold text-slate-900 outline-none cursor-pointer pr-3"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} hành khách
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="h-[58px] rounded-2xl bg-gradient-to-r from-blue-800 to-blue-600 text-white font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-900/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all"
          >
            <Search className="w-6 h-6" />
            Tìm chuyến
          </button>
        </form>
      </div>
    </div>
  );
};

export default SearchTripBox;