import React from 'react';

const BookingHistoryTable = ({ bookings }) => {
  if (!bookings || bookings.length === 0) return <div className="text-center py-4">Không có lịch sử đặt vé</div>;
  return (
    <table className="min-w-full border divide-y">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-2">Mã đặt</th>
          <th className="px-4 py-2">Chuyến</th>
          <th className="px-4 py-2">Ngày</th>
          <th className="px-4 py-2">Trạng thái</th>
        </tr>
      </thead>
      <tbody>
        {bookings.map((b) => (
          <tr key={b.id} className="border-t">
            <td className="px-4 py-2">{b.id}</td>
            <td className="px-4 py-2">{b.trip?.code || ''}</td>
            <td className="px-4 py-2">{new Date(b.createdAt).toLocaleDateString()}</td>
            <td className="px-4 py-2">{b.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BookingHistoryTable;
