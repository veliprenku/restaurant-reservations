'use client';

import { useState } from 'react';
import { formatTime, formatDateDisplay } from '@/lib/utils';

export default function ReservationsList({ 
  reservations, 
  onEdit, 
  onDelete,
  searchTerm,
  onSearchChange 
}) {
  const [sortBy, setSortBy] = useState('date'); // date, time, name

  const sortedReservations = [...reservations].sort((a, b) => {
    if (sortBy === 'date') {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return a.start_time.localeCompare(b.start_time);
    }
    if (sortBy === 'time') {
      return a.start_time.localeCompare(b.start_time);
    }
    if (sortBy === 'name') {
      return a.customer_name.localeCompare(b.customer_name);
    }
    return 0;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="date">Sort by Date</option>
          <option value="time">Sort by Time</option>
          <option value="name">Sort by Name</option>
        </select>
      </div>

      <div className="space-y-3">
        {sortedReservations.map(reservation => (
          <div
            key={reservation.id}
            className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold">{reservation.customer_name}</h3>
                  <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {reservation.people_count} people
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Date:</span> {formatDateDisplay(reservation.date)}
                  </div>
                  <div>
                    <span className="font-medium">Time:</span> {formatTime(reservation.start_time)} - {formatTime(reservation.end_time)}
                  </div>
                  <div>
                    <span className="font-medium">Phone:</span> {reservation.phone}
                  </div>
                  <div>
                    <span className="font-medium">Table:</span> {reservation.table?.name} ({reservation.table?.room?.name})
                  </div>
                </div>
                
                {reservation.comment && (
                  <div className="mt-2 text-sm text-gray-600">
                    <span className="font-medium">Comment:</span> {reservation.comment}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(reservation)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(reservation.id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedReservations.length === 0 && (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
          No reservations found.
        </div>
      )}
    </div>
  );
}
