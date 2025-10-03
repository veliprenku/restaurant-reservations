'use client';

import { useState, useEffect } from 'react';
import { getTableStatus, getStatusColor, formatTime, formatDateDisplay } from '@/lib/utils';

export default function DashboardView({ 
  rooms, 
  tables, 
  reservations, 
  selectedDate, 
  onTableClick 
}) {
  const [currentTime, setCurrentTime] = useState(null);

  useEffect(() => {
    // Get current time in HH:MM:SS format
    const updateTime = () => {
      const now = new Date();
      const timeString = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:00`;
      setCurrentTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getTableReservations = (tableId) => {
    return reservations.filter(r => r.table_id === tableId);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="text-xl font-semibold mb-2">
          {formatDateDisplay(selectedDate)}
        </h2>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 border-2 border-green-500 rounded"></div>
            <span>Free</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-100 border-2 border-red-500 rounded"></div>
            <span>Reserved Now</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-100 border-2 border-yellow-500 rounded"></div>
            <span>Reserved Later</span>
          </div>
        </div>
      </div>

      {rooms.map(room => {
        const roomTables = tables.filter(t => t.room_id === room.id);
        if (roomTables.length === 0) return null;

        return (
          <div key={room.id} className="bg-white rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold mb-4">{room.name}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {roomTables.map(table => {
                const status = getTableStatus(table.id, reservations, selectedDate, currentTime);
                const tableReservations = getTableReservations(table.id);

                return (
                  <div
                    key={table.id}
                    onClick={() => onTableClick(table)}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${getStatusColor(status)}`}
                  >
                    <div className="font-semibold text-lg mb-1">{table.name}</div>
                    <div className="text-sm mb-3">Capacity: {table.capacity}</div>
                    
                    {tableReservations.length > 0 && (
                      <div className="space-y-2 text-xs">
                        {tableReservations.map(reservation => (
                          <div key={reservation.id} className="bg-white bg-opacity-50 rounded p-2">
                            <div className="font-medium">{reservation.customer_name}</div>
                            <div>{formatTime(reservation.start_time)} - {formatTime(reservation.end_time)}</div>
                            <div>{reservation.people_count} people</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {rooms.length === 0 && (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
          No rooms available. Please add rooms and tables first.
        </div>
      )}
    </div>
  );
}
