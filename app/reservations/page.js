'use client';

import { useState, useEffect } from 'react';
import {
  getAllReservations,
  updateReservation,
  deleteReservation,
  getTables,
  searchReservations,
  checkReservationOverlap
} from '@/lib/supabase';
import ReservationsList from '@/components/ReservationsList';
import Modal from '@/components/Modal';
import ReservationForm from '@/components/ReservationForm';
import Toast from '@/components/Toast';
import Link from 'next/link';
import { exportToCSV } from '@/lib/utils';

export default function ReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [reservationsData, tablesData] = await Promise.all([
        getAllReservations(),
        getTables()
      ]);
      setReservations(reservationsData);
      setTables(tablesData);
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

  const handleSearch = async (term) => {
    setSearchTerm(term);
    if (term.trim()) {
      try {
        const results = await searchReservations(term);
        setReservations(results);
      } catch (error) {
        console.error('Error searching:', error);
      }
    } else {
      loadData();
    }
  };

  const handleEdit = (reservation) => {
    setEditingReservation(reservation);
    setShowModal(true);
  };

  const handleUpdate = async (data) => {
    try {
      // Check for overlapping reservations (excluding current one)
      const hasOverlap = await checkReservationOverlap(
        data.table_id,
        data.date,
        data.start_time,
        data.end_time,
        editingReservation.id
      );

      if (hasOverlap) {
        showToast('This table is already reserved for the selected time', 'error');
        return;
      }

      await updateReservation(editingReservation.id, data);
      showToast('Reservation updated successfully');
      setShowModal(false);
      setEditingReservation(null);
      loadData();
    } catch (error) {
      console.error('Error updating reservation:', error);
      showToast('Error updating reservation', 'error');
    }
  };

  const handleDelete = async (id) => {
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

  const handleExportAll = () => {
    exportToCSV(reservations, 'all_reservations.csv');
    showToast('Exported successfully');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <h1 className="text-2xl font-bold">All Reservations</h1>
            <nav className="flex flex-wrap gap-2">
              <Link
                href="/"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Dashboard
              </Link>
              <Link
                href="/manage"
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
              >
                Manage Tables
              </Link>
              <button
                onClick={handleExportAll}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Export All
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <ReservationsList
          reservations={reservations}
          onEdit={handleEdit}
          onDelete={handleDelete}
          searchTerm={searchTerm}
          onSearchChange={handleSearch}
        />
      </main>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingReservation(null);
        }}
        title="Edit Reservation"
      >
        <ReservationForm
          tables={tables}
          onSubmit={handleUpdate}
          onCancel={() => {
            setShowModal(false);
            setEditingReservation(null);
          }}
          initialData={editingReservation}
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
