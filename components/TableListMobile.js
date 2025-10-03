'use client';

import { useState } from 'react';

export default function TableListMobile({ 
  tables, 
  reservations, 
  currentRoom,
  onTableSelect,
  selectedTables 
}) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter tables for current room
  const roomTables = tables.filter(t => t.room_id === currentRoom);

  // Get table status
  const getTableStatus = (tableId) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:00`;

    const tableReservations = reservations.filter(r => 
      r.table_id === tableId && r.date === today
    );

    const currentReservation = tableReservations.find(r => 
      r.start_time <= currentTimeStr && r.end_time > currentTimeStr
    );

    if (currentReservation) {
      return {
        status: 'occupied',
        color: 'from-red-500 to-red-600',
        textColor: 'text-white',
        reservation: currentReservation
      };
    }

    const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    const twoHoursLaterStr = `${String(twoHoursLater.getHours()).padStart(2, '0')}:${String(twoHoursLater.getMinutes()).padStart(2, '0')}:00`;
    
    const upcomingReservation = tableReservations.find(r => 
      r.start_time > currentTimeStr && r.start_time <= twoHoursLaterStr
    );

    if (upcomingReservation) {
      return {
        status: 'upcoming',
        color: 'from-amber-400 to-amber-500',
        textColor: 'text-gray-900',
        reservation: upcomingReservation
      };
    }

    return {
      status: 'available',
      color: 'from-emerald-500 to-emerald-600',
      textColor: 'text-white',
      reservation: null
    };
  };

  // Filter by search
  const filteredTables = roomTables.filter(table => 
    table.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    table.room?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isSelected = (tableId) => {
    return selectedTables.some(t => t.id === tableId);
  };

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="sticky top-0 z-10 bg-white rounded-xl shadow-lg p-3">
        <input
          type="text"
          placeholder="🔍 Search tables..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {/* Table list */}
      <div className="space-y-3">
        {filteredTables.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-xl">
            <p className="text-gray-500">No tables found</p>
          </div>
        ) : (
          filteredTables.map(table => {
            const status = getTableStatus(table.id);
            const selected = isSelected(table.id);

            return (
              <div
                key={table.id}
                onClick={() => onTableSelect(table)}
                className={`
                  bg-gradient-to-br ${status.color}
                  rounded-xl shadow-lg p-4 
                  cursor-pointer active:scale-95 transition-all
                  ${selected ? 'ring-4 ring-indigo-500' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={`font-bold text-lg ${status.textColor}`}>
                      {table.name}
                      {selected && <span className="ml-2">✓</span>}
                    </h3>
                    <p className={`text-sm ${status.textColor} opacity-90`}>
                      Capacity: {table.capacity} people
                    </p>
                  </div>
                  <div className={`text-right ${status.textColor}`}>
                    <p className="text-xs font-semibold uppercase">
                      {status.status}
                    </p>
                    {status.reservation && (
                      <>
                        <p className="text-sm font-bold mt-1">
                          {status.reservation.customer_name}
                        </p>
                        <p className="text-xs opacity-90">
                          {status.reservation.start_time?.substring(0, 5)} - {status.reservation.end_time?.substring(0, 5)}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Today's schedule preview */}
                {reservations.filter(r => r.table_id === table.id && r.date === new Date().toISOString().split('T')[0]).length > 1 && (
                  <div className={`mt-3 pt-3 border-t ${status.textColor} border-white/30`}>
                    <p className={`text-xs font-semibold mb-1 ${status.textColor}`}>
                      Today's Reservations:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {reservations
                        .filter(r => r.table_id === table.id && r.date === new Date().toISOString().split('T')[0])
                        .sort((a, b) => a.start_time.localeCompare(b.start_time))
                        .map((res, idx) => (
                          <span key={idx} className={`text-xs ${status.textColor} bg-white/20 px-2 py-1 rounded`}>
                            {res.start_time?.substring(0, 5)}
                          </span>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <p className="text-xs font-bold text-gray-700 mb-2">Status Legend</p>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg mx-auto mb-1"></div>
            <span className="text-xs text-gray-700">Available</span>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg mx-auto mb-1"></div>
            <span className="text-xs text-gray-700">Upcoming</span>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg mx-auto mb-1"></div>
            <span className="text-xs text-gray-700">Occupied</span>
          </div>
        </div>
      </div>
    </div>
  );
}
