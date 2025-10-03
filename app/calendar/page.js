'use client';

import { useState, useEffect } from 'react';
import { 
  getTables, 
  getAllReservations,
  addReservation,
  updateReservation,
  deleteReservation,
  checkReservationOverlap
} from '@/lib/supabase';
import { getToday, exportToCSV } from '@/lib/utils';
import Calendar from '@/components/Calendar';
import DayDrawer from '@/components/DayDrawer';
import StatsWidget from '@/components/StatsWidget';
import Modal from '@/components/Modal';
import ReservationForm from '@/components/ReservationForm';
import Toast from '@/components/Toast';
import Link from 'next/link';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [tables, setTables] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tablesData, reservationsData] = await Promise.all([
        getTables(),
        getAllReservations()
      ]);
      setTables(tablesData);
      setReservations(reservationsData);
    } catch (error) {
      console.error('Error loading data:', error);
      showToast('Error loading data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setShowDrawer(true);
  };

  const handleToday = () => {
    setSelectedDate(getToday());
  };

  const handleAddReservation = async (data) => {
    try {
      console.log('Form data received:', data);
      
      // Ensure table_id is a number (bigint)
      const reservationData = {
        ...data,
        table_id: parseInt(data.table_id),
        people_count: parseInt(data.people_count)
      };
      
      console.log('Processed reservation data:', reservationData);
      
      // Check for overlapping reservations
      const hasOverlap = await checkReservationOverlap(
        reservationData.table_id,
        reservationData.date,
        reservationData.start_time,
        reservationData.end_time
      );

      if (hasOverlap) {
        showToast('This table is already reserved for the selected time', 'error');
        return;
      }

      const result = await addReservation(reservationData);
      console.log('Reservation added successfully:', result);
      showToast('Reservation added successfully');
      setShowModal(false);
      loadData();
    } catch (error) {
      console.error('Error adding reservation:', error);
      console.error('Error details:', error.message, error.details, error.hint);
      showToast(error.message || 'Error adding reservation', 'error');
    }
  };

  const handleEditReservation = (reservation) => {
    setEditingReservation(reservation);
    setShowModal(true);
    setShowDrawer(false);
  };

  const handleUpdateReservation = async (data) => {
    try {
      // Ensure proper data types
      const reservationData = {
        ...data,
        table_id: parseInt(data.table_id),
        people_count: parseInt(data.people_count)
      };
      
      const hasOverlap = await checkReservationOverlap(
        reservationData.table_id,
        reservationData.date,
        reservationData.start_time,
        reservationData.end_time,
        editingReservation.id
      );

      if (hasOverlap) {
        showToast('This table is already reserved for the selected time', 'error');
        return;
      }

      await updateReservation(editingReservation.id, reservationData);
      showToast('Reservation updated successfully');
      setShowModal(false);
      setEditingReservation(null);
      loadData();
    } catch (error) {
      console.error('Error updating reservation:', error);
      showToast(error.message || 'Error updating reservation', 'error');
    }
  };

  const handleDeleteReservation = async (id) => {
    if (!confirm('Are you sure you want to delete this reservation?')) {
      return;
    }

    try {
      await deleteReservation(id);
      showToast('Reservation deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting reservation:', error);
      showToast('Error deleting reservation', 'error');
    }
  };

  const handleExport = () => {
    const dayReservations = reservations.filter(r => r.date === selectedDate);
    const filename = `reservations_${selectedDate}.csv`;
    exportToCSV(dayReservations, filename);
    showToast('Exported successfully');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto animate-bounce shadow-2xl">
            🍽️
          </div>
          <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Loading...</div>
        </div>
      </div>
    );
  }

  const selectedDayReservations = reservations.filter(r => r.date === selectedDate);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Modern Professional Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-30 shadow-sm">
        <div className="container mx-auto px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Logo & Title */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg">
                  🍽️
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Restaurant Manager
                  </h1>
                  <p className="text-xs text-gray-500 hidden sm:block">Reservation System</p>
                </div>
              </div>
              {/* Mobile Add Button */}
              <button
                onClick={() => {
                  setEditingReservation(null);
                  setShowModal(true);
                }}
                className="sm:hidden w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
              >
                <span className="text-xl">+</span>
              </button>
            </div>

            {/* Navigation - Desktop */}
            <nav className="hidden lg:flex items-center gap-2">
              <Link
                href="/floor-plan"
                className="px-4 py-2 bg-white border-2 border-indigo-200 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all shadow-sm hover:shadow flex items-center gap-2 text-sm font-semibold"
              >
                <span>🗺️</span>
                <span>Floor Plan</span>
              </Link>
              <Link
                href="/reservations"
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-all shadow-sm hover:shadow flex items-center gap-2 text-sm font-medium"
              >
                <span>📋</span>
                <span>All Reservations</span>
              </Link>
              <Link
                href="/manage"
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-all shadow-sm hover:shadow flex items-center gap-2 text-sm font-medium"
              >
                <span>⚙️</span>
                <span>Manage</span>
              </Link>
              <button
                onClick={handleExport}
                disabled={selectedDayReservations.length === 0}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-all shadow-sm hover:shadow disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 text-sm font-medium"
              >
                <span>📥</span>
                <span>Export</span>
              </button>
              <button
                onClick={() => {
                  setEditingReservation(null);
                  setShowModal(true);
                }}
                className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 text-sm font-medium"
              >
                <span className="text-lg">+</span>
                <span>New Reservation</span>
              </button>
            </nav>

            {/* Navigation - Mobile/Tablet */}
            <div className="flex lg:hidden items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1">
              <Link
                href="/reservations"
                className="flex-shrink-0 px-3 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-xs font-medium shadow-sm flex items-center gap-1.5"
              >
                <span>📋</span>
                <span className="hidden sm:inline">All</span>
              </Link>
              <Link
                href="/manage"
                className="flex-shrink-0 px-3 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-xs font-medium shadow-sm flex items-center gap-1.5"
              >
                <span>⚙️</span>
                <span className="hidden sm:inline">Manage</span>
              </Link>
              <button
                onClick={handleExport}
                disabled={selectedDayReservations.length === 0}
                className="flex-shrink-0 px-3 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-xs font-medium shadow-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
              >
                <span>📥</span>
                <span className="hidden sm:inline">Export</span>
              </button>
              <button
                onClick={() => {
                  setEditingReservation(null);
                  setShowModal(true);
                }}
                className="hidden sm:flex flex-shrink-0 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg text-sm font-medium shadow-lg items-center gap-1.5"
              >
                <span>+</span>
                <span>New</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        <StatsWidget 
          reservations={reservations} 
          tables={tables}
          selectedDate={selectedDate}
        />

        <Calendar
          reservations={reservations}
          selectedDate={selectedDate}
          onDateSelect={handleDateSelect}
          onToday={handleToday}
        />
      </main>

      <DayDrawer
        isOpen={showDrawer}
        onClose={() => setShowDrawer(false)}
        selectedDate={selectedDate}
        reservations={selectedDayReservations}
        onEdit={handleEditReservation}
        onDelete={handleDeleteReservation}
      />

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingReservation(null);
        }}
        title={editingReservation ? 'Edit Reservation' : 'Add Reservation'}
      >
        <ReservationForm
          tables={tables}
          onSubmit={editingReservation ? handleUpdateReservation : handleAddReservation}
          onCancel={() => {
            setShowModal(false);
            setEditingReservation(null);
          }}
          initialData={editingReservation}
          selectedDate={selectedDate}
        />
      </Modal>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
