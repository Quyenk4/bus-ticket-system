import { CalendarDays, Map, SearchX } from 'lucide-react';

const EmptySearchState = ({ message = "Không có chuyến phù hợp từ hôm nay trở đi." }) => {
  const scrollToSearch = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="flex flex-col items-center justify-center rounded-[28px] border border-blue-100 bg-white px-6 py-16 text-center shadow-xl shadow-blue-900/5">
      <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-light">
        <SearchX className="h-11 w-11 text-primary" />
        <span className="absolute right-1 top-2 h-5 w-5 rounded-full bg-secondary shadow-lg shadow-yellow-500/30" />
      </div>

      <h3 className="text-2xl font-black text-slate-900">{message}</h3>
      <p className="mx-auto mt-3 max-w-lg text-sm font-medium leading-6 text-slate-500">
        Thử đổi ngày đi, điểm đón/trả hoặc bộ lọc loại xe. Hệ thống chỉ hiển thị các chuyến đang mở bán.
      </p>

      <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        <button
          type="button"
          onClick={scrollToSearch}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-100 bg-white px-5 py-3 text-sm font-black text-primary transition-colors hover:border-primary hover:bg-primary-light"
        >
          <CalendarDays className="h-5 w-5" />
          Đổi ngày đi
        </button>
        <button
          type="button"
          onClick={scrollToSearch}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-900/20 transition-colors hover:bg-primary-dark"
        >
          <Map className="h-5 w-5" />
          Đổi hành trình
        </button>
      </div>
    </div>
  );
};

export default EmptySearchState;
