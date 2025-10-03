'use client';

export default function StatsWidget({ reservations, tables, selectedDate }) {
  const today = new Date().toISOString().split('T')[0];
  
  const todayReservations = reservations.filter(r => r.date === today);
  const totalReservationsToday = todayReservations.length;
  const totalPeopleToday = todayReservations.reduce((sum, r) => sum + r.people_count, 0);
  
  // Get unique reserved tables for today
  const reservedTableIdsToday = new Set(todayReservations.map(r => r.table_id));
  const reservedTablesToday = reservedTableIdsToday.size;
  const freeTablesToday = tables.length - reservedTablesToday;

  // Stats for selected date (if different from today)
  const selectedReservations = reservations.filter(r => r.date === selectedDate);
  const totalReservationsSelected = selectedReservations.length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div className="bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs sm:text-sm font-semibold opacity-90">Today's Bookings</div>
          <div className="text-2xl sm:text-3xl">📅</div>
        </div>
        <div className="text-3xl sm:text-4xl font-bold mb-1">{totalReservationsToday}</div>
        {selectedDate !== today && (
          <div className="text-xs opacity-75">
            Selected: {totalReservationsSelected}
          </div>
        )}
      </div>
      
      <div className="bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs sm:text-sm font-semibold opacity-90">Expected Guests</div>
          <div className="text-2xl sm:text-3xl">👥</div>
        </div>
        <div className="text-3xl sm:text-4xl font-bold mb-1">{totalPeopleToday}</div>
        <div className="text-xs opacity-75">
          Total people today
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-rose-500 via-red-600 to-pink-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs sm:text-sm font-semibold opacity-90">Reserved Tables</div>
          <div className="text-2xl sm:text-3xl">🔴</div>
        </div>
        <div className="text-3xl sm:text-4xl font-bold mb-1">{reservedTablesToday}</div>
        <div className="text-xs opacity-75">
          Booked for today
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-emerald-500 via-green-600 to-teal-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs sm:text-sm font-semibold opacity-90">Available Now</div>
          <div className="text-2xl sm:text-3xl">✅</div>
        </div>
        <div className="text-3xl sm:text-4xl font-bold mb-1">{freeTablesToday}</div>
        <div className="text-xs opacity-75">
          Free tables today
        </div>
      </div>
    </div>
  );
}
