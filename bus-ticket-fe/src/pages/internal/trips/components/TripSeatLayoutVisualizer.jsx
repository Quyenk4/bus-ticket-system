import React from 'react';
import { Armchair, MonitorDot, AlertCircle } from 'lucide-react';

const TripSeatLayoutVisualizer = ({ seats, busType }) => {
  if (!seats || seats.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <MonitorDot className="w-12 h-12 mb-3 text-gray-400 opacity-50" />
        <p className="font-medium">Chưa có sơ đồ ghế</p>
      </div>
    );
  }

  // Get distinct floors
  const floors = [...new Set(seats.map(s => s.floorNo))].sort((a, b) => a - b);
  
  // Find max columns to establish grid structure
  const maxColumn = Math.max(...seats.map(s => s.columnIndex));

  // Determine background color based on seat status
  const getSeatColor = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300';
      case 'HOLDING':
        return 'bg-amber-50 text-amber-600 border-amber-200 cursor-not-allowed';
      case 'BOOKED':
        return 'bg-blue-50 text-blue-600 border-blue-200 cursor-not-allowed';
      case 'BLOCKED':
        return 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60';
      default:
        return 'bg-gray-50 text-gray-500 border-gray-200';
    }
  };

  const getSeatTooltip = (status) => {
    switch (status) {
      case 'AVAILABLE': return 'Còn trống';
      case 'HOLDING': return 'Đang giữ chỗ';
      case 'BOOKED': return 'Đã đặt';
      case 'BLOCKED': return 'Khóa ghế';
      default: return '';
    }
  };

  return (
    <div className="space-y-8">
      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-6 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded border border-emerald-200 bg-emerald-50"></div>
          <span className="text-sm font-medium text-gray-600">Còn trống</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded border border-amber-200 bg-amber-50"></div>
          <span className="text-sm font-medium text-gray-600">Đang giữ</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded border border-blue-200 bg-blue-50"></div>
          <span className="text-sm font-medium text-gray-600">Đã đặt</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded border border-gray-200 bg-gray-100 opacity-60"></div>
          <span className="text-sm font-medium text-gray-600">Khóa ghế</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
        {floors.map(floorNo => {
          // Filter seats for this floor
          const floorSeats = seats.filter(s => s.floorNo === floorNo);
          
          // Group by row
          const rows = [...new Set(floorSeats.map(s => s.rowIndex))].sort((a, b) => a - b);
          
          return (
            <div key={floorNo} className="flex-1 max-w-sm w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <MonitorDot className="w-5 h-5 text-primary" />
                  {floors.length > 1 ? `Tầng ${floorNo}` : 'Sơ đồ ghế'}
                </h3>
                <span className="text-xs font-semibold text-primary bg-primary-light/10 px-3 py-1.5 rounded-full">
                  {busType?.name || 'Sơ đồ'}
                </span>
              </div>
              
              {/* Bus Front Indicator */}
              <div className="w-full flex justify-center mb-10">
                <div className="w-3/4 h-12 border-2 border-gray-300 border-b-0 rounded-t-[3rem] flex items-center justify-center bg-gray-50 relative overflow-hidden">
                  <div className="absolute w-full h-4 bg-gray-200/50 bottom-0"></div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest relative z-10">
                    Phía trước
                  </span>
                </div>
              </div>
              
              {/* Grid layout dynamically based on maxColumn */}
              <div className="w-full overflow-x-auto pb-4 custom-scrollbar">
                <div 
                  className="grid gap-3 sm:gap-4 mx-auto min-w-max" 
                  style={{ 
                    gridTemplateColumns: `repeat(${maxColumn}, minmax(0, 1fr))`,
                    width: 'fit-content'
                  }}
                >
                {rows.map(rowIdx => {
                  return Array.from({ length: maxColumn }, (_, colIdx) => {
                    const colNum = colIdx + 1;
                    const seat = floorSeats.find(s => s.rowIndex === rowIdx && s.columnIndex === colNum);
                    
                    if (!seat) {
                      // Render empty space for aisles
                      return <div key={`empty-${rowIdx}-${colNum}`} className="w-12 h-12" />;
                    }

                    const isAvailable = seat.status === 'AVAILABLE';

                    return (
                      <div
                        key={seat.id}
                        title={getSeatTooltip(seat.status)}
                        className={`w-12 h-14 relative flex flex-col items-center justify-center rounded-t-xl rounded-b-md border-2 transition-all duration-200
                          ${getSeatColor(seat.status)}
                        `}
                      >
                        {/* Seat back rest detail */}
                        <div className={`absolute -top-1 w-8 h-2 rounded-t-full opacity-40
                          ${isAvailable ? 'bg-emerald-400' : 'bg-gray-400'}
                        `} />
                        
                        <span className="text-sm font-bold mt-1 tracking-tighter">
                          {seat.seatNumber}
                        </span>
                        
                        {/* Arm rests */}
                        <div className="absolute left-0 w-1 h-6 bg-black/5 rounded-r-md"></div>
                        <div className="absolute right-0 w-1 h-6 bg-black/5 rounded-l-md"></div>
                      </div>
                    );
                  });
                })}
                </div>
              </div>
              
              {/* Bus Back Indicator */}
              <div className="w-full flex justify-center mt-10 pt-4">
                <div className="w-full h-8 border-t-2 border-gray-200 flex items-center justify-center text-xs font-bold text-gray-300 uppercase tracking-widest">
                  Phía sau
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TripSeatLayoutVisualizer;
