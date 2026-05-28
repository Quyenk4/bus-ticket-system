import { ArrowDownUp } from 'lucide-react';

const SORT_OPTIONS = [
  { id: 'earliest', label: 'Đi sớm nhất' },
  { id: 'latest', label: 'Đi muộn nhất' },
  { id: 'cheapest', label: 'Giá thấp nhất' },
];

const SearchSortBar = ({ sortBy, onSortChange, resultCount }) => {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-blue-100 bg-white p-4 shadow-lg shadow-blue-900/5 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Kết quả tìm kiếm</p>
        <p className="mt-1 text-lg font-black text-slate-900">
          <span className="text-primary">{Number(resultCount) || 0}</span> chuyến phù hợp
        </p>
      </div>

      <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-1 md:pb-0">
        <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-slate-500">
          <ArrowDownUp className="h-4 w-4 text-secondary" />
          Sắp xếp
        </span>
        <div className="flex shrink-0 rounded-2xl bg-slate-100 p-1">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onSortChange(option.id)}
              className={`rounded-xl px-3 py-2 text-sm font-bold transition-all md:px-4 ${
                sortBy === option.id
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchSortBar;
