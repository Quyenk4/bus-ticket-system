import { Bus, Clock3, Filter, RotateCcw } from 'lucide-react';

const BUS_TYPES = [
  { id: 'SEAT_16', label: 'Xe ghế ngồi 16 chỗ' },
  { id: 'SEAT_29', label: 'Xe ghế ngồi 29 chỗ' },
  { id: 'SEAT_45', label: 'Xe ghế ngồi 45 chỗ' },
  { id: 'SLEEPER_34', label: 'Xe giường nằm 34 chỗ' },
  { id: 'SLEEPER_40', label: 'Xe giường nằm 40 chỗ' },
  { id: 'VIP_22', label: 'Xe VIP 22 chỗ' },
];

const TIME_RANGES = [
  { id: 'early', label: '00:00 - 06:00' },
  { id: 'morning', label: '06:00 - 12:00' },
  { id: 'afternoon', label: '12:00 - 18:00' },
  { id: 'evening', label: '18:00 - 24:00' },
];

const SearchFilterBar = ({ filters, onFilterChange }) => {
  const safeFilters = {
    busTypes: Array.isArray(filters?.busTypes) ? filters.busTypes : [],
    timeRanges: Array.isArray(filters?.timeRanges) ? filters.timeRanges : [],
  };

  const handleBusTypeChange = (type) => {
    const busTypes = safeFilters.busTypes.includes(type)
      ? safeFilters.busTypes.filter((item) => item !== type)
      : [...safeFilters.busTypes, type];
    onFilterChange({ ...safeFilters, busTypes });
  };

  const handleTimeRangeChange = (rangeId) => {
    const timeRanges = safeFilters.timeRanges.includes(rangeId)
      ? safeFilters.timeRanges.filter((item) => item !== rangeId)
      : [...safeFilters.timeRanges, rangeId];
    onFilterChange({ ...safeFilters, timeRanges });
  };

  return (
    <aside className="rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-blue-900/5">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-base font-black text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-light text-primary">
            <Filter className="h-5 w-5" />
          </span>
          Bộ lọc
        </div>
        <button
          type="button"
          onClick={() => onFilterChange({ busTypes: [], timeRanges: [] })}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-500 transition-colors hover:border-primary hover:text-primary"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Xóa
        </button>
      </div>

      <div className="mb-7">
        <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-slate-500">
          <Clock3 className="h-4 w-4 text-secondary" />
          Giờ đi
        </h3>
        <div className="space-y-2.5">
          {TIME_RANGES.map((range) => (
            <label key={range.id} className="group flex cursor-pointer items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-blue-50">
              <span className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-slate-300 transition-all checked:border-primary checked:bg-primary focus:ring-0"
                  checked={safeFilters.timeRanges.includes(range.id)}
                  onChange={() => handleTimeRangeChange(range.id)}
                />
                <svg className="pointer-events-none absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm font-bold text-slate-600 transition-colors group-hover:text-primary">
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-slate-500">
          <Bus className="h-4 w-4 text-secondary" />
          Loại xe
        </h3>
        <div className="space-y-2.5">
          {BUS_TYPES.map((type) => (
            <label key={type.id} className="group flex cursor-pointer items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-blue-50">
              <span className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-slate-300 transition-all checked:border-primary checked:bg-primary focus:ring-0"
                  checked={safeFilters.busTypes.includes(type.id)}
                  onChange={() => handleBusTypeChange(type.id)}
                />
                <svg className="pointer-events-none absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm font-bold text-slate-600 transition-colors group-hover:text-primary">
                {type.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SearchFilterBar;
