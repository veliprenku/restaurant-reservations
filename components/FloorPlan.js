'use client';

import { useState, useEffect } from 'react';
import { Rnd } from 'react-rnd';

export default function FloorPlan({ 
  tables, 
  reservations, 
  currentRoom, 
  selectedDate,
  selectedTime,
  onTableSelect,
  selectedTables,
  onUpdateTablePosition,
  isEditMode = false
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Filter tables for current room
  const roomTables = tables.filter(t => t.room_id === currentRoom);

  // Get table status (available, occupied, upcoming)
  const getTableStatus = (tableId) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:00`;

    const tableReservations = reservations.filter(r => 
      r.table_id === tableId && r.date === today
    );

    // Check if currently occupied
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

    // Check for upcoming reservation (within next 2 hours)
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

  const handleTableClick = (table) => {
    if (!isEditMode) {
      onTableSelect(table);
    }
  };

  const isSelected = (tableId) => {
    return selectedTables.some(t => t.id === tableId);
  };

  if (roomTables.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl">
        <div className="text-center">
          <p className="text-gray-500 text-lg">No tables in this room</p>
          <p className="text-gray-400 text-sm mt-2">Add tables in Manage Tables</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[calc(100vh-280px)] min-h-[600px] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 rounded-2xl border-2 border-gray-200 overflow-hidden">
      {/* Grid pattern for better positioning */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(0,0,0,.05) 25%, rgba(0,0,0,.05) 26%, transparent 27%, transparent 74%, rgba(0,0,0,.05) 75%, rgba(0,0,0,.05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(0,0,0,.05) 25%, rgba(0,0,0,.05) 26%, transparent 27%, transparent 74%, rgba(0,0,0,.05) 75%, rgba(0,0,0,.05) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Tables */}
      {roomTables.map(table => {
        const status = getTableStatus(table.id);
        const selected = isSelected(table.id);

        return isEditMode ? (
          // Edit mode: draggable and resizable
          <Rnd
            key={table.id}
            default={{
              x: Number(table.position_x) || 100,
              y: Number(table.position_y) || 100,
              width: Number(table.width) || 150,
              height: Number(table.height) || 100,
            }}
            bounds="parent"
            onDragStop={(e, d) => {
              onUpdateTablePosition(table.id, {
                position_x: d.x,
                position_y: d.y
              });
            }}
            onResizeStop={(e, direction, ref, delta, position) => {
              onUpdateTablePosition(table.id, {
                position_x: position.x,
                position_y: position.y,
                width: ref.offsetWidth,
                height: ref.offsetHeight
              });
            }}
            className={`
              bg-gradient-to-br ${status.color} 
              rounded-xl shadow-lg border-2 border-white
              cursor-move
            `}
          >
            <div className="h-full flex flex-col items-center justify-center p-2">
              <p className={`font-bold text-sm ${status.textColor}`}>{table.name}</p>
              <p className={`text-xs ${status.textColor} opacity-90`}>Cap: {table.capacity}</p>
              {status.reservation && (
                <p className={`text-xs ${status.textColor} mt-1 text-center`}>
                  {status.reservation.customer_name.split(' ')[0]}
                </p>
              )}
            </div>
          </Rnd>
        ) : (
          // View mode: clickable for selection
          <div
            key={table.id}
            onClick={() => handleTableClick(table)}
            className={`
              absolute bg-gradient-to-br ${status.color} 
              rounded-xl shadow-lg border-2 
              ${selected ? 'border-indigo-500 ring-4 ring-indigo-300' : 'border-white'}
              cursor-pointer hover:scale-105 transition-all
              flex flex-col items-center justify-center p-2
            `}
            style={{
              left: `${Number(table.position_x) || 100}px`,
              top: `${Number(table.position_y) || 100}px`,
              width: `${Number(table.width) || 150}px`,
              height: `${Number(table.height) || 100}px`,
              transform: `rotate(${Number(table.rotation) || 0}deg)`
            }}
          >
            <p className={`font-bold text-sm ${status.textColor}`}>{table.name}</p>
            <p className={`text-xs ${status.textColor} opacity-90`}>Cap: {table.capacity}</p>
            {status.reservation && (
              <>
                <p className={`text-xs ${status.textColor} mt-1 font-semibold`}>
                  {status.status === 'occupied' ? 'Now:' : 'Next:'}
                </p>
                <p className={`text-xs ${status.textColor} text-center`}>
                  {status.reservation.customer_name.split(' ')[0]}
                </p>
                <p className={`text-xs ${status.textColor} opacity-80`}>
                  {status.reservation.start_time?.substring(0, 5)}
                </p>
              </>
            )}
            {selected && (
              <div className="absolute -top-2 -right-2 bg-indigo-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                ✓
              </div>
            )}
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
        <p className="text-xs font-bold text-gray-700 mb-2">Status Legend</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded"></div>
            <span className="text-xs text-gray-700">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-br from-amber-400 to-amber-500 rounded"></div>
            <span className="text-xs text-gray-700">Upcoming (2h)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-br from-red-500 to-red-600 rounded"></div>
            <span className="text-xs text-gray-700">Occupied</span>
          </div>
        </div>
      </div>

      {/* Edit mode indicator */}
      {isEditMode && (
        <div className="absolute top-4 left-4 bg-indigo-500 text-white px-4 py-2 rounded-xl shadow-lg font-semibold text-sm">
          📐 Edit Mode: Drag & Resize Tables
        </div>
      )}
    </div>
  );
}
