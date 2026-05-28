import { useEffect, useMemo, useState } from 'react';
import { Loader2, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import toast from 'react-hot-toast';
import { useSearchParams } from 'react-router-dom';
import publicTripApi from '../../api/publicTripApi';
import SearchTripBox from '../../components/customer/SearchTripBox';
import EmptySearchState from '../../components/customer/search/EmptySearchState';
import SearchFilterBar from '../../components/customer/search/SearchFilterBar';
import SearchResultCard from '../../components/customer/search/SearchResultCard';
import SearchSortBar from '../../components/customer/search/SearchSortBar';

const getTripHour = (trip) => {
  const date = new Date(trip?.departureTime);
  return Number.isNaN(date.getTime()) ? null : date.getHours();
};

const matchesTimeRange = (hour, ranges) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return true;
  if (hour === null) return false;
  return ranges.some((range) => {
    if (range === 'early') return hour >= 0 && hour < 6;
    if (range === 'morning') return hour >= 6 && hour < 12;
    if (range === 'afternoon') return hour >= 12 && hour < 18;
    if (range === 'evening') return hour >= 18 && hour < 24;
    return false;
  });
};

const SearchSkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((item) => (
      <div key={item} className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-md">
        <div className="flex animate-pulse flex-col gap-4 lg:flex-row">
          <div className="flex-1 space-y-4">
            <div className="h-6 w-32 rounded-full bg-slate-200" />
            <div className="grid gap-4 sm:grid-cols-[100px_1fr]">
              <div className="h-28 rounded-xl bg-slate-200" />
              <div className="space-y-3">
                <div className="h-5 w-3/4 rounded-full bg-slate-200" />
                <div className="h-4 w-1/2 rounded-full bg-slate-200" />
                <div className="h-5 w-2/3 rounded-full bg-slate-200" />
              </div>
            </div>
          </div>
          <div className="h-32 rounded-xl bg-slate-200 lg:w-48" />
        </div>
      </div>
    ))}
  </div>
);

const CustomerSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ busTypes: [], timeRanges: [] });
  const [sortBy, setSortBy] = useState('earliest');

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const urlDate = searchParams.get('date');
    if (urlDate && urlDate < todayStr) {
      const newParams = new URLSearchParams(searchParams);
      newParams.set('date', todayStr);
      setSearchParams(newParams, { replace: true });
      toast.error('Ngày tìm kiếm không thể ở quá khứ. Đã chuyển về hôm nay!');
    }
  }, [searchParams, setSearchParams, todayStr]);

  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const rawDate = searchParams.get('date') || '';
  const date = rawDate && rawDate < todayStr ? todayStr : rawDate;
  const passengers = searchParams.get('passengers') || 1;

  useEffect(() => {
    let mounted = true;

    const fetchTrips = async () => {
      setLoading(true);
      try {
        const response = await publicTripApi.searchTrips({ from, to, date, passengers });
        if (mounted) {
          setTrips(Array.isArray(response) ? response : []);
        }
      } catch (error) {
        console.error('Failed to fetch trips:', error);
        if (mounted) {
          setTrips([]);
          toast.error('Không thể tải danh sách chuyến xe. Vui lòng thử lại!');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchTrips();
    return () => {
      mounted = false;
    };
  }, [from, to, date, passengers]);

  const sortedTrips = useMemo(() => {
    const safeTrips = Array.isArray(trips) ? trips : [];
    const busTypes = Array.isArray(filters?.busTypes) ? filters.busTypes : [];
    const timeRanges = Array.isArray(filters?.timeRanges) ? filters.timeRanges : [];

    const nowTime = new Date();
    const filteredTrips = safeTrips.filter((trip) => {
      if (trip?.departureTime && new Date(trip.departureTime) < nowTime) return false;
      if (trip?.status === 'COMPLETED' || trip?.status === 'CANCELLED' || trip?.status === 'RUNNING') return false;
      if (busTypes.length > 0 && !busTypes.includes(trip?.busType)) return false;
      return matchesTimeRange(getTripHour(trip), timeRanges);
    });

    return [...filteredTrips].sort((a, b) => {
      if (sortBy === 'latest') return new Date(b?.departureTime) - new Date(a?.departureTime);
      if (sortBy === 'cheapest') return (Number(a?.ticketPrice) || 0) - (Number(b?.ticketPrice) || 0);
      return new Date(a?.departureTime) - new Date(b?.departureTime);
    });
  }, [filters, sortBy, trips]);

  return (
    <div className="min-h-screen bg-[#F5F7FB] pb-16 font-sans w-full overflow-x-hidden">
      {/* Compact Header Section */}
      <section className="bg-[#0A2E6D] px-4 py-6 text-white shadow-md">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
                {from && to ? `Vé xe từ ${from} đi ${to}` : 'Tìm chuyến xe phù hợp'}
              </h1>
              <p className="mt-1 text-sm font-medium text-blue-100/80">
                Đặt vé nhanh chóng, an toàn và tiện lợi.
              </p>
            </div>
            
            {(from || to) && (
              <div className="inline-flex items-center rounded-xl bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur-sm border border-white/10 shadow-inner">
                {from || 'Điểm đi'} <span className="text-[#FFD700] mx-2">→</span> {to || 'Điểm đến'}
              </div>
            )}
          </div>

          <div className="w-full">
            <SearchTripBox />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto mt-6 max-w-7xl px-4 w-full relative z-10">
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SearchFilterBar filters={filters} onFilterChange={setFilters} />
          </div>

          <section className="min-w-0 flex-1 space-y-4">
            <SearchSortBar sortBy={sortBy} onSortChange={setSortBy} resultCount={sortedTrips.length} />

            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:p-6 w-full">
              <div className="mb-5 flex items-center gap-2 text-sm font-bold text-gray-700">
                <SlidersHorizontal className="h-4 w-4 text-[#0A2E6D]" />
                {from && to ? 'Kết quả tìm kiếm' : 'Các chuyến đang mở bán'}
                {loading && <Loader2 className="h-4 w-4 animate-spin text-[#C96B3B]" />}
              </div>

              {loading ? (
                <SearchSkeleton />
              ) : Array.isArray(sortedTrips) && sortedTrips.length > 0 ? (
                <div className="space-y-5">
                  {sortedTrips.map((trip, index) => (
                    <SearchResultCard key={trip?.tripId || `${trip?.tripCode || 'trip'}-${index}`} trip={trip} />
                  ))}
                </div>
              ) : (
                <EmptySearchState message={!(from && to) ? "Hiện chưa có chuyến xe phù hợp." : undefined} />
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default CustomerSearchPage;
