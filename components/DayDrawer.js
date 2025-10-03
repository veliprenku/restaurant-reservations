'use client';

import { useEffect } from 'react';
import { formatTime } from '@/lib/utils';

export default function DayDrawer({ isOpen, onClose, selectedDate, reservations, onEdit, onDelete }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formatDateDisplay = (dateString) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const sortedReservations = [...reservations].sort((a, b) => 
    a.start_time.localeCompare(b.start_time)
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full sm:w-[500px] bg-gradient-to-b from-white to-gray-50 shadow-2xl z-50 overflow-y-auto animate-slide-in">
        <div className="sticky top-0 bg-white/95 backdrop-blur-lg border-b border-gray-200 px-4 sm:px-6 py-4 flex justify-between items-center shadow-sm z-10">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Reservations</h2>
            <p className="text-sm text-gray-600 mt-0.5">{formatDateDisplay(selectedDate)}</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-all"
          >
            <span className="text-2xl">×</span>
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {sortedReservations.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <div className="text-6xl mb-4 opacity-50">📅</div>
              <div className="text-lg font-medium">No reservations for this day</div>
              <p className="text-sm mt-2 text-gray-400">Click "New Reservation" to add one</p>
            </div>
          ) : (
            sortedReservations.map(reservation => (
              <div
                key={reservation.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
              >
                {/* Time and People */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-base sm:text-lg font-bold text-indigo-600">
                      {formatTime(reservation.start_time)}
                    </span>
                    <span className="text-gray-300">→</span>
                    <span className="text-base sm:text-lg font-bold text-indigo-600">
                      {formatTime(reservation.end_time)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1.5 rounded-xl text-sm font-bold shadow-lg">
                    <span>👥</span>
                    <span>{reservation.people_count}</span>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="mb-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-3">
                  <div className="font-bold text-lg text-gray-900 mb-1">
                    {reservation.customer_name}
                  </div>
                  <div className="text-sm text-gray-600 flex items-center gap-2">
                    <span>📞</span>
                    <span>{reservation.phone}</span>
                  </div>
                </div>

                {/* Table and Room */}
                <div className="flex flex-wrap items-center gap-2 mb-4 text-sm">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-lg font-semibold shadow flex items-center gap-1.5">
                    <span>🪑</span>
                    <span>{reservation.table?.name}</span>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-3 py-1.5 rounded-lg font-semibold shadow flex items-center gap-1.5">
                    <span>🏠</span>
                    <span>{reservation.table?.room?.name}</span>
                  </div>
                  <div className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg font-medium text-xs">
                    Seats: {reservation.table?.capacity}
                  </div>
                </div>

                {/* Comment */}
                {reservation.comment && (
                  <div className="bg-amber-50 border-l-4 border-amber-400 p-3 mb-4 rounded-r-xl">
                    <div className="text-sm text-gray-700">
                      <span className="font-semibold text-amber-700">💬 Note: </span>
                      {reservation.comment}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => onEdit(reservation)}
                    className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all font-semibold shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                  >
                    <span>✏️</span>
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => onDelete(reservation.id)}
                    className="flex-1 px-4 py-2.5 bg-gradient-to-r from-rose-500 to-red-600 text-white rounded-xl hover:from-rose-600 hover:to-red-700 transition-all font-semibold shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                  >
                    <span>🗑️</span>
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
