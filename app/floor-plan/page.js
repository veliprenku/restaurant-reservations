'use client';

import { useState, useEffect } from 'react';
import { getTables, getAllReservations, updateTable, addTable } from '@/lib/supabase';
import { getRooms, addReservation } from '@/lib/supabase';
import FloorPlan from '@/components/FloorPlan';
import TableListMobile from '@/components/TableListMobile';
import Modal from '@/components/Modal';
import ReservationForm from '@/components/ReservationForm';
import Toast from '@/components/Toast';
import Link from 'next/link';

export default function FloorPlanPage() {
  const [rooms, setRooms] = useState([]);
  const [tables, setTables] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [selectedTables, setSelectedTables] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddTableModalOpen, setIsAddTableModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newTableName, setNewTableName] = useState('');
  const [newTableCapacity, setNewTableCapacity] = useState('4');

  useEffect(() => {
    loadData();
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const checkMobile = () => {
    setIsMobile(window.innerWidth < 768);
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const [roomsData, tablesData, reservationsData] = await Promise.all([
        getRooms(),
        getTables(),
        getAllReservations()
      ]);
      
      setRooms(roomsData);
      setTables(tablesData);
      setReservations(reservationsData);
      
      if (roomsData.length > 0 && !currentRoom) {
        setCurrentRoom(roomsData[0].id);
      }
    } catch (error) {
      showToast('Error loading data', 'error');
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleTableSelect = (table) => {
    console.log('Table clicked:', table);
    setSelectedTables(prev => {
      const isSelected = prev.some(t => t.id === table.id);
      console.log('Is selected:', isSelected);
      if (isSelected) {
        const newSelection = prev.filter(t => t.id !== table.id);
        console.log('New selection (removed):', newSelection);
        return newSelection;
      } else {
        const newSelection = [...prev, table];
        console.log('New selection (added):', newSelection);
        return newSelection;
      }
    });
  };

  const handleCreateReservation = () => {
    console.log('handleCreateReservation called');
    console.log('Selected tables:', selectedTables);
    if (selectedTables.length === 0) {
      showToast('Please select at least one table', 'error');
      return;
    }
    console.log('Opening modal...');
    setIsModalOpen(true);
  };

  const handleAddReservation = async (data) => {
    try {
      console.log('Creating reservation for tables:', selectedTables);
      console.log('Form data:', data);

      // Create reservation for each selected table
      const promises = selectedTables.map(table => {
        const reservationData = {
          ...data,
          table_id: parseInt(table.id),
          people_count: parseInt(data.people_count)
        };
        console.log('Creating reservation:', reservationData);
        return addReservation(reservationData);
      });

      await Promise.all(promises);

      showToast(`Reservation created for ${selectedTables.length} table(s)!`, 'success');
      setIsModalOpen(false);
      setSelectedTables([]);
      loadData();
    } catch (error) {
      console.error('Error adding reservation:', error);
      console.error('Error details:', error.message, error.details, error.hint);
      showToast(error.message || 'Error creating reservation', 'error');
    }
  };

  const handleUpdateTablePosition = async (tableId, position) => {
    try {
      await updateTable(tableId, position);
      // Update local state
      setTables(prev => prev.map(t => 
        t.id === tableId ? { ...t, ...position } : t
      ));
    } catch (error) {
      console.error('Error updating table position:', error);
      showToast('Error updating table position', 'error');
    }
  };

  const handleAddTable = async () => {
    if (!newTableName.trim()) {
      showToast('Please enter a table name', 'error');
      return;
    }
    if (!currentRoom) {
      showToast('Please select a room first', 'error');
      return;
    }

    try {
      const tableData = {
        name: newTableName.trim(),
        capacity: parseInt(newTableCapacity),
        room_id: currentRoom,
        position_x: 100,
        position_y: 100,
        width: 150,
        height: 100
      };

      await addTable(tableData);
      showToast(`Table "${newTableName}" added successfully!`, 'success');
      setIsAddTableModalOpen(false);
      setNewTableName('');
      setNewTableCapacity('4');
      loadData();
    } catch (error) {
      console.error('Error adding table:', error);
      showToast(error.message || 'Error adding table', 'error');
    }
  };

  const currentRoomName = rooms.find(r => r.id === currentRoom)?.name || '';

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-semibold">Loading floor plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b-2 border-gray-200 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                🍽️ Restaurant Floor Plan
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {currentRoomName} • {selectedTables.length} selected
              </p>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setIsAddTableModalOpen(true)}
                className="px-4 py-2 border-2 border-emerald-200 text-emerald-600 rounded-xl hover:bg-emerald-50 font-semibold transition-all text-sm"
              >
                + Add Table Here
              </button>
              <Link
                href="/calendar"
                className="px-4 py-2 border-2 border-indigo-200 text-indigo-600 rounded-xl hover:bg-indigo-50 font-semibold transition-all text-sm"
              >
                📅 Calendar View
              </Link>
              <Link
                href="/manage"
                className="px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold transition-all text-sm"
              >
                ⚙️ Manage
              </Link>
              {!isMobile && (
                <button
                  onClick={() => setIsEditMode(!isEditMode)}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all text-sm ${
                    isEditMode
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                      : 'border-2 border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {isEditMode ? '✓ Done Editing' : '📐 Edit Layout'}
                </button>
              )}
              <button
                onClick={handleCreateReservation}
                disabled={selectedTables.length === 0}
                className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                + New Reservation
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Room tabs */}
      <div className="bg-white border-b-2 border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
            {rooms.map(room => (
              <button
                key={room.id}
                onClick={() => {
                  setCurrentRoom(room.id);
                  setSelectedTables([]);
                }}
                className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                  currentRoom === room.id
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="container mx-auto px-4 py-6">
        {isMobile ? (
          <TableListMobile
            tables={tables}
            reservations={reservations}
            currentRoom={currentRoom}
            onTableSelect={handleTableSelect}
            selectedTables={selectedTables}
          />
        ) : (
          <FloorPlan
            tables={tables}
            reservations={reservations}
            currentRoom={currentRoom}
            selectedDate={new Date().toISOString().split('T')[0]}
            onTableSelect={handleTableSelect}
            selectedTables={selectedTables}
            onUpdateTablePosition={handleUpdateTablePosition}
            isEditMode={isEditMode}
          />
        )}

        {/* Selected tables summary */}
        {selectedTables.length > 0 && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-2xl p-4 border-2 border-indigo-200 max-w-lg w-full mx-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold text-gray-900">
                  {selectedTables.length} Table{selectedTables.length > 1 ? 's' : ''} Selected
                </p>
                <p className="text-sm text-gray-600">
                  {selectedTables.map(t => t.name).join(', ')}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedTables([])}
                  className="px-4 py-2 border-2 border-gray-200 rounded-xl hover:bg-gray-50 font-semibold text-sm"
                >
                  Clear
                </button>
                <button
                  onClick={handleCreateReservation}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 font-semibold shadow-lg text-sm"
                >
                  Reserve
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal for creating reservation */}
      {isModalOpen && (
        <Modal
          title={`Create Reservation for ${selectedTables.length} Table${selectedTables.length > 1 ? 's' : ''}`}
          onClose={() => setIsModalOpen(false)}
        >
          <ReservationForm
            tables={tables}
            onSubmit={handleAddReservation}
            onCancel={() => setIsModalOpen(false)}
            selectedDate={new Date().toISOString().split('T')[0]}
            preSelectedTables={selectedTables}
          />
        </Modal>
      )}

      {/* Modal for adding table */}
      {isAddTableModalOpen && (
        <Modal
          title={`Add Table to ${currentRoomName}`}
          onClose={() => {
            setIsAddTableModalOpen(false);
            setNewTableName('');
            setNewTableCapacity('4');
          }}
        >
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-xl p-4">
              <p className="text-sm text-emerald-700">
                ✨ Table will be added to <strong>{currentRoomName}</strong> at position (100, 100).
                Use Edit Mode to reposition it after creation.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Table Name *</label>
              <input
                type="text"
                value={newTableName}
                onChange={(e) => setNewTableName(e.target.value)}
                placeholder="e.g., Table 15, VIP-1, Terrace-A"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Capacity (people) *</label>
              <input
                type="number"
                value={newTableCapacity}
                onChange={(e) => setNewTableCapacity(e.target.value)}
                min="1"
                max="20"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t-2 border-gray-100">
              <button
                type="button"
                onClick={() => {
                  setIsAddTableModalOpen(false);
                  setNewTableName('');
                  setNewTableCapacity('4');
                }}
                className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTable}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl hover:from-emerald-600 hover:to-green-700 font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Add Table
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Toast notifications */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
