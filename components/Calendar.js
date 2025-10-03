'use client';

import { useState, useEffect } from 'react';

export default function Calendar({ reservations, selectedDate, onDateSelect, onToday }) {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate));

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const formatDateKey = (year, month, day) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getReservationCount = (dateKey) => {
    return reservations.filter(r => r.date === dateKey).length;
  };

  const getDateColor = (count) => {
    if (count === 0) return 'bg-white border-gray-200 text-gray-700 hover:border-gray-300';
    if (count <= 3) return 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-300 text-amber-900 hover:border-amber-400';
    return 'bg-gradient-to-br from-rose-50 to-red-50 border-rose-400 text-rose-900 hover:border-rose-500';
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth);

  const previousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    onToday();
  };

  const isToday = (day) => {
    const today = new Date();
    return year === today.getFullYear() && 
           month === today.getMonth() && 
           day === today.getDate();
  };

  const isSelected = (day) => {
    const dateKey = formatDateKey(year, month, day);
    return dateKey === selectedDate;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Create array of days to display (including empty slots for alignment)
  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-4 sm:p-6">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          {monthNames[month]} {year}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="px-3 sm:px-4 py-2 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-all shadow-sm hover:shadow font-medium text-sm sm:text-base"
          >
            ← <span className="hidden sm:inline">Prev</span>
          </button>
          <button
            onClick={goToToday}
            className="px-3 sm:px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl font-medium text-sm sm:text-base"
          >
            Today
          </button>
          <button
            onClick={nextMonth}
            className="px-3 sm:px-4 py-2 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-all shadow-sm hover:shadow font-medium text-sm sm:text-base"
          >
            <span className="hidden sm:inline">Next</span> →
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border-2 border-gray-200 rounded"></div>
          <span className="text-gray-600 font-medium">Free</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-300 rounded"></div>
          <span className="text-gray-600 font-medium">Few (1-3)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-rose-50 to-red-50 border-2 border-rose-400 rounded"></div>
          <span className="text-gray-600 font-medium">Busy (4+)</span>
        </div>
      </div>

      {/* Day Names */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
        {dayNames.map(day => (
          <div key={day} className="text-center font-bold text-gray-500 py-2 text-xs sm:text-sm">
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{day.charAt(0)}</span>
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const dateKey = formatDateKey(year, month, day);
          const count = getReservationCount(dateKey);
          const colorClass = getDateColor(count);
          const today = isToday(day);
          const selected = isSelected(day);

          return (
            <button
              key={day}
              onClick={() => onDateSelect(dateKey)}
              className={`
                aspect-square border-2 rounded-xl p-1 sm:p-2 transition-all
                hover:shadow-lg hover:scale-105 active:scale-95
                flex flex-col items-center justify-center
                ${colorClass}
                ${today ? 'ring-2 ring-indigo-500 ring-offset-2' : ''}
                ${selected ? 'ring-2 ring-purple-500 ring-offset-2 shadow-lg' : ''}
              `}
            >
              <div className="text-base sm:text-lg font-bold">{day}</div>
              {count > 0 && (
                <div className={`mt-0.5 sm:mt-1 text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 rounded-full ${
                  count <= 3 
                    ? 'bg-amber-500 text-white' 
                    : 'bg-rose-500 text-white'
                }`}>
                  {count}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
