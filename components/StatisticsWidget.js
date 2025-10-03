'use client';

export default function StatisticsWidget({ reservations, tables }) {
  const totalReservations = reservations.length;
  const totalPeople = reservations.reduce((sum, r) => sum + r.people_count, 0);
  
  // Get unique reserved tables
  const reservedTableIds = new Set(reservations.map(r => r.table_id));
  const reservedTables = reservedTableIds.size;
  const freeTables = tables.length - reservedTables;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-sm text-gray-600 mb-1">Total Reservations</div>
        <div className="text-3xl font-bold text-blue-600">{totalReservations}</div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-sm text-gray-600 mb-1">Total People</div>
        <div className="text-3xl font-bold text-purple-600">{totalPeople}</div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-sm text-gray-600 mb-1">Reserved Tables</div>
        <div className="text-3xl font-bold text-red-600">{reservedTables}</div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-sm text-gray-600 mb-1">Free Tables</div>
        <div className="text-3xl font-bold text-green-600">{freeTables}</div>
      </div>
    </div>
  );
}
