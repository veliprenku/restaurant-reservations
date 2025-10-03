'use client';

import { useState } from 'react';

export default function ManageRoomsAndTables({ 
  rooms, 
  tables, 
  onAddRoom, 
  onUpdateRoom, 
  onDeleteRoom,
  onAddTable,
  onUpdateTable,
  onDeleteTable 
}) {
  const [editingRoom, setEditingRoom] = useState(null);
  const [editingTable, setEditingTable] = useState(null);
  const [newRoomName, setNewRoomName] = useState('');
  const [newTableData, setNewTableData] = useState({ name: '', room_id: '', capacity: '' });

  const handleAddRoom = () => {
    if (newRoomName.trim()) {
      onAddRoom(newRoomName.trim());
      setNewRoomName('');
    }
  };

  const handleUpdateRoom = (id, name) => {
    if (name.trim()) {
      onUpdateRoom(id, name.trim());
      setEditingRoom(null);
    }
  };

  const handleAddTable = () => {
    if (newTableData.name && newTableData.room_id && newTableData.capacity) {
      onAddTable({
        name: newTableData.name,
        room_id: newTableData.room_id,
        capacity: parseInt(newTableData.capacity)
      });
      setNewTableData({ name: '', room_id: '', capacity: '' });
    }
  };

  const handleUpdateTable = (id, data) => {
    if (data.name && data.room_id && data.capacity) {
      onUpdateTable(id, {
        name: data.name,
        room_id: data.room_id,
        capacity: parseInt(data.capacity)
      });
      setEditingTable(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Rooms Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold mb-4">Rooms</h3>
        
        <div className="mb-4 flex gap-2">
          <input
            type="text"
            placeholder="Room name"
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddRoom()}
            className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleAddRoom}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Add Room
          </button>
        </div>

        <div className="space-y-2">
          {rooms.map(room => (
            <div key={room.id} className="flex items-center gap-2 p-3 border rounded-lg">
              {editingRoom === room.id ? (
                <>
                  <input
                    type="text"
                    defaultValue={room.name}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleUpdateRoom(room.id, e.target.value);
                      }
                    }}
                    className="flex-1 px-2 py-1 border rounded focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <button
                    onClick={() => setEditingRoom(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1 font-medium">{room.name}</span>
                  <button
                    onClick={() => setEditingRoom(room.id)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Delete this room? All tables in this room will also be deleted.')) {
                        onDeleteRoom(room.id);
                      }
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        {rooms.length === 0 && (
          <div className="text-center text-gray-500 py-4">No rooms yet</div>
        )}
      </div>

      {/* Tables Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold mb-4">Tables</h3>
        
        <div className="mb-4 space-y-2">
          <input
            type="text"
            placeholder="Table name"
            value={newTableData.name}
            onChange={(e) => setNewTableData({ ...newTableData, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select
            value={newTableData.room_id}
            onChange={(e) => setNewTableData({ ...newTableData, room_id: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select Room</option>
            {rooms.map(room => (
              <option key={room.id} value={room.id}>{room.name}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Capacity"
              value={newTableData.capacity}
              onChange={(e) => setNewTableData({ ...newTableData, capacity: e.target.value })}
              min="1"
              className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleAddTable}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Add Table
            </button>
          </div>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {tables.map(table => (
            <div key={table.id} className="p-3 border rounded-lg">
              {editingTable === table.id ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    defaultValue={table.name}
                    onChange={(e) => setEditingTable({ ...table, name: e.target.value })}
                    className="w-full px-2 py-1 border rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    defaultValue={table.room_id}
                    onChange={(e) => setEditingTable({ ...editingTable, room_id: e.target.value })}
                    className="w-full px-2 py-1 border rounded focus:ring-2 focus:ring-blue-500"
                  >
                    {rooms.map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    defaultValue={table.capacity}
                    onChange={(e) => setEditingTable({ ...editingTable, capacity: e.target.value })}
                    min="1"
                    className="w-full px-2 py-1 border rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateTable(table.id, editingTable)}
                      className="flex-1 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingTable(null)}
                      className="flex-1 px-3 py-1 border rounded hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{table.name}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingTable(table)}
                        className="text-blue-500 hover:text-blue-700 text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Delete this table?')) {
                            onDeleteTable(table.id);
                          }
                        }}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    Room: {table.room?.name} | Capacity: {table.capacity}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {tables.length === 0 && (
          <div className="text-center text-gray-500 py-4">No tables yet</div>
        )}
      </div>
    </div>
  );
}
