import React from 'react';

const TripSeatSelector = ({ seats, selectedSeatIds, onSeatToggle }) => {
  if (!seats || seats.length === 0) return null;

  // Group seats by floor
  const floor1Seats = seats.filter(s => s.floorNo === 1);
  const floor2Seats = seats.filter(s => s.floorNo === 2);

  const renderFloor = (floorSeats, floorName) => {
    if (floorSeats.length === 0) return null;

    // Determine grid size
    const maxRow = Math.max(...floorSeats.map(s => s.rowIndex));
    const maxCol = Math.max(...floorSeats.map(s => s.columnIndex));

    // Create a 2D array [row][col] -> seat
    const grid = Array(maxRow).fill(null).map(() => Array(maxCol).fill(null));
    
    floorSeats.forEach(seat => {
      // rowIndex and columnIndex are 1-based in our backend
      grid[seat.rowIndex - 1][seat.columnIndex - 1] = seat;
    });

    return (
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{floorName}</h3>
        <div className="inline-block bg-gray-100 p-4 rounded-xl border border-gray-200">
          <div className="flex flex-col gap-3">
            {grid.map((row, rIndex) => (
              <div key={rIndex} className="flex gap-3 justify-center">
                {row.map((seat, cIndex) => {
                  if (!seat) {
                    // Render empty space
                    return <div key={`empty-${rIndex}-${cIndex}`} className="w-12 h-12" />;
                  }

                  const isSelected = selectedSeatIds.includes(seat.id);
                  const isAvailable = seat.status === 'AVAILABLE';
                  
                  let seatClasses = "w-12 h-12 rounded-lg flex items-center justify-center text-xs font-bold border-2 transition-all shadow-sm ";
                  
                  if (isSelected) {
                    seatClasses += "bg-blue-600 border-blue-600 text-white cursor-pointer shadow-blue-200 shadow-lg transform scale-105";
                  } else if (isAvailable) {
                    seatClasses += "bg-emerald-50 border-emerald-500 text-emerald-700 cursor-pointer hover:bg-emerald-100";
                  } else if (seat.status === 'HOLDING') {
                    seatClasses += "bg-amber-100 border-amber-400 text-amber-800 cursor-not-allowed opacity-80";
                  } else if (seat.status === 'BOOKED') {
                    seatClasses += "bg-rose-100 border-rose-400 text-rose-700 cursor-not-allowed opacity-80";
                  } else {
                    seatClasses += "bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed opacity-50";
                  }

                  return (
                    <div
                      key={seat.id}
                      className={seatClasses}
                      onClick={() => isAvailable && onSeatToggle(seat)}
                      title={`${seat.seatNumber} - ${seat.status}`}
                    >
                      {seat.seatNumber}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between text-xs text-gray-500">
            <span>Tài xế</span>
            <span>Cửa lên/xuống</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-auto p-2">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-emerald-50 border-2 border-emerald-500 rounded"></div>
          <span className="text-gray-600">Trống (AVAILABLE)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 border-2 border-blue-600 rounded"></div>
          <span className="text-gray-600">Đang chọn</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-amber-100 border-2 border-amber-400 rounded"></div>
          <span className="text-gray-600">Đang giữ (HOLDING)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-rose-100 border-2 border-rose-400 rounded"></div>
          <span className="text-gray-600">Đã đặt (BOOKED)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-200 border-2 border-gray-300 rounded"></div>
          <span className="text-gray-600">Khóa (BLOCKED)</span>
        </div>
      </div>

      <div className="flex flex-col items-center">
        {renderFloor(floor1Seats, 'Tầng 1')}
        {renderFloor(floor2Seats, 'Tầng 2')}
      </div>
    </div>
  );
};

export default TripSeatSelector;
