import React, { useMemo } from 'react';

const SeatLayoutVisualizer = ({ seats, busType, isAdmin, onToggleSeat }) => {
  // Group seats by floor
  const floors = useMemo(() => {
    if (!seats || seats.length === 0) return {};
    
    const sortedSeats = [...seats].sort((a, b) => {
      if ((a.floorNo || 1) !== (b.floorNo || 1)) return (a.floorNo || 1) - (b.floorNo || 1);
      if (a.rowIndex !== b.rowIndex) return a.rowIndex - b.rowIndex;
      if (a.columnIndex !== b.columnIndex) return a.columnIndex - b.columnIndex;
      return (a.seatNumber || '').localeCompare(b.seatNumber || '');
    });

    return sortedSeats.reduce((acc, seat) => {
      const floor = seat.floorNo || 1;
      if (!acc[floor]) acc[floor] = [];
      acc[floor].push(seat);
      return acc;
    }, {});
  }, [seats]);

  const sortedFloorKeys = Object.keys(floors).sort((a, b) => Number(a) - Number(b));

  const renderFloor = (floorNumber, floorSeats) => {
    // Find grid boundaries
    const maxRow = Math.max(...floorSeats.map(s => s.rowIndex), 1);
    const maxCol = Math.max(...floorSeats.map(s => s.columnIndex), 1);

    return (
      <div key={`floor-${floorNumber}`} className="mb-8 flex flex-col items-center">
        <h4 className="font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2 w-full text-center">
          {sortedFloorKeys.length > 1 ? `Tầng ${floorNumber}` : 'Sơ đồ ghế'}
        </h4>
        
        <div className="inline-block bg-gray-50/50 p-6 rounded-2xl shadow-sm border border-gray-200">
          <div className="flex flex-col gap-4">
            {/* Front of Bus Indicator */}
            <div className="text-center text-xs font-semibold text-gray-400 mb-2 tracking-widest border-b border-gray-200 pb-2 w-full">
              --- PHÍA TRƯỚC (TÀI XẾ) ---
            </div>
            
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: `repeat(${maxCol}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${maxRow}, minmax(0, 1fr))`,
                gap: '12px' 
              }}
              className="justify-items-center relative"
            >
              {floorSeats.map((seat) => {
                const isActive = seat.active;
                
                return (
                  <div 
                    key={seat.id}
                    onClick={() => isAdmin && onToggleSeat && onToggleSeat(seat)}
                    style={{ 
                      gridColumn: seat.columnIndex, 
                      gridRow: seat.rowIndex,
                      cursor: isAdmin ? 'pointer' : 'default'
                    }}
                    className={`
                      w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-bold text-sm
                      transition-all shadow-sm border-2 relative group
                      ${isActive 
                        ? 'bg-white border-primary text-primary hover:bg-primary-50' 
                        : 'bg-gray-200 border-gray-300 text-gray-500 opacity-60'}
                    `}
                    title={`Ghế ${seat.seatNumber} - ${seat.seatTypeLabel || seat.seatType}${isAdmin ? (isActive ? ' (Click để tạm ngưng ghế)' : ' (Click để kích hoạt lại ghế)') : ''}`}
                  >
                    {seat.seatNumber}
                    <div className="absolute inset-0 border border-black/5 rounded-xl pointer-events-none"></div>
                  </div>
                );
              })}
            </div>
            
            {/* Back of Bus Indicator */}
            <div className="text-center text-xs font-semibold text-gray-400 mt-2 tracking-widest border-t border-gray-200 pt-2 w-full">
              --- PHÍA SAU ---
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!seats || seats.length === 0) {
    return (
      <div className="text-center p-8 bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <p className="text-gray-500 font-medium">Chưa có thông tin sơ đồ ghế cho xe này.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-center mb-8 gap-8 border-b border-gray-100 pb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-white border-2 border-primary rounded-md shadow-sm"></div>
          <span className="text-sm font-medium text-gray-700">Đang hoạt động</span>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-gray-100 border-2 border-gray-200 rounded-md shadow-sm opacity-70"></div>
          <span className="text-sm font-medium text-gray-500">Ngừng hoạt động</span>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-12 justify-center items-start">
        {sortedFloorKeys.map(floor => renderFloor(floor, floors[floor]))}
      </div>
    </div>
  );
};

export default SeatLayoutVisualizer;
