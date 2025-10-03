'use client';

import { useState, useEffect } from 'react';
import {
  getRooms,
  getTables,
  addRoom,
  updateRoom,
  deleteRoom,
  addTable,
  updateTable,
  deleteTable
} from '@/lib/supabase';
import ManageRoomsAndTables from '@/components/ManageRoomsAndTables';
import Toast from '@/components/Toast';
import Link from 'next/link';

export default function ManagePage() {
  const [rooms, setRooms] = useState([]);
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [roomsData, tablesData] = await Promise.all([
        getRooms(),
        getTables()
      ]);
      setRooms(roomsData);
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

  const handleAddRoom = async (name) => {
    try {
      await addRoom(name);
      showToast('Room added successfully');
      loadData();
    } catch (error) {
      console.error('Error adding room:', error);
      showToast('Error adding room', 'error');
    }
  };

  const handleUpdateRoom = async (id, name) => {
    try {
      await updateRoom(id, name);
      showToast('Room updated successfully');
      loadData();
    } catch (error) {
      console.error('Error updating room:', error);
      showToast('Error updating room', 'error');
    }
  };

  const handleDeleteRoom = async (id) => {
    try {
      await deleteRoom(id);
      showToast('Room deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting room:', error);
      showToast('Error deleting room', 'error');
    }
  };

  const handleAddTable = async (tableData) => {
    try {
      await addTable(tableData);
      showToast('Table added successfully');
      loadData();
    } catch (error) {
      console.error('Error adding table:', error);
      showToast('Error adding table', 'error');
    }
  };

  const handleUpdateTable = async (id, tableData) => {
    try {
      await updateTable(id, tableData);
      showToast('Table updated successfully');
      loadData();
    } catch (error) {
      console.error('Error updating table:', error);
      showToast('Error updating table', 'error');
    }
  };

  const handleDeleteTable = async (id) => {
    try {
      await deleteTable(id);
      showToast('Table deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting table:', error);
      showToast('Error deleting table', 'error');
    }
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
            <h1 className="text-2xl font-bold">Manage Tables & Rooms</h1>
            <nav className="flex flex-wrap gap-2">
              <Link
                href="/"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Dashboard
              </Link>
              <Link
                href="/reservations"
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
              >
                All Reservations
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <ManageRoomsAndTables
          rooms={rooms}
          tables={tables}
          onAddRoom={handleAddRoom}
          onUpdateRoom={handleUpdateRoom}
          onDeleteRoom={handleDeleteRoom}
          onAddTable={handleAddTable}
          onUpdateTable={handleUpdateTable}
          onDeleteTable={handleDeleteTable}
        />
      </main>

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
