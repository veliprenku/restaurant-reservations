// Format date to YYYY-MM-DD
export function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Format time to HH:MM
export function formatTime(time) {
  if (!time) return '';
  return time.substring(0, 5);
}

// Calculate end time based on start time and duration in hours
export function calculateEndTime(startTime, durationHours) {
  const [hours, minutes] = startTime.split(':').map(Number);
  const startDate = new Date();
  startDate.setHours(hours, minutes, 0);
  
  const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000);
  
  return `${String(endDate.getHours()).padStart(2, '0')}:${String(endDate.getMinutes()).padStart(2, '0')}:00`;
}

// Check if a time is between start and end
export function isTimeBetween(time, startTime, endTime) {
  return time >= startTime && time < endTime;
}

// Get table status for a given date and time
export function getTableStatus(tableId, reservations, selectedDate, currentTime = null) {
  const tableReservations = reservations.filter(r => 
    r.table_id === tableId && r.date === selectedDate
  );
  
  if (tableReservations.length === 0) {
    return 'free'; // Green
  }
  
  // If no current time specified, check if there are any reservations that day
  if (!currentTime) {
    return 'reserved-later'; // Yellow (reserved sometime today)
  }
  
  // Check if currently reserved
  const isCurrentlyReserved = tableReservations.some(r => 
    isTimeBetween(currentTime, r.start_time, r.end_time)
  );
  
  if (isCurrentlyReserved) {
    return 'reserved'; // Red
  }
  
  return 'reserved-later'; // Yellow
}

// Get color class based on status
export function getStatusColor(status) {
  switch (status) {
    case 'free':
      return 'bg-green-100 border-green-500 text-green-800';
    case 'reserved':
      return 'bg-red-100 border-red-500 text-red-800';
    case 'reserved-later':
      return 'bg-yellow-100 border-yellow-500 text-yellow-800';
    default:
      return 'bg-gray-100 border-gray-500 text-gray-800';
  }
}

// Export reservations to CSV
export function exportToCSV(reservations, filename = 'reservations.csv') {
  const headers = ['Date', 'Start Time', 'End Time', 'Customer Name', 'Phone', 'People', 'Table', 'Room', 'Comment'];
  
  const rows = reservations.map(r => [
    r.date,
    formatTime(r.start_time),
    formatTime(r.end_time),
    r.customer_name,
    r.phone,
    r.people_count,
    r.table?.name || '',
    r.table?.room?.name || '',
    r.comment || ''
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Format date for display (e.g., "Friday, Oct 3, 2025")
export function formatDateDisplay(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

// Get today's date in YYYY-MM-DD format
export function getToday() {
  return formatDate(new Date());
}
