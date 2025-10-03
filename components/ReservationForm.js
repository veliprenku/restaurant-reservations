'use client';

import { useState, useEffect } from 'react';
import { calculateEndTime } from '@/lib/utils';

export default function ReservationForm({ 
  tables, 
  onSubmit, 
  onCancel, 
  initialData = null,
  selectedDate = null,
  preSelectedTables = [] // New prop for pre-selected tables
}) {
  const [formData, setFormData] = useState({
    customer_name: '',
    phone: '',
    people_count: '',
    date: selectedDate || '',
    start_time: '',
    duration: '2',
    end_time: '',
    table_id: preSelectedTables.length > 0 ? preSelectedTables[0].id : '', // Use first pre-selected table
    comment: ''
  });

  useEffect(() => {
    if (initialData) {
      // Extract just HH:MM from the times (remove seconds if present)
      const startTime = initialData.start_time?.substring(0, 5) || '';
      const endTime = initialData.end_time?.substring(0, 5) || '';
      
      setFormData({
        customer_name: initialData.customer_name || '',
        phone: initialData.phone || '',
        people_count: initialData.people_count || '',
        date: initialData.date || '',
        start_time: startTime,
        duration: '2',
        end_time: endTime,
        table_id: initialData.table_id || '',
        comment: initialData.comment || ''
      });
    }
  }, [initialData]);

  useEffect(() => {
    // Only auto-calculate if we're not loading initial data
    if (formData.start_time && formData.duration && !initialData) {
      const endTime = calculateEndTime(formData.start_time, parseFloat(formData.duration));
      setFormData(prev => ({ ...prev, end_time: endTime }));
    }
  }, [formData.start_time, formData.duration, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Ensure times are in HH:MM:SS format
    const formatTime = (time) => {
      if (!time) return '';
      // If already has seconds (HH:MM:SS), return as is
      if (time.split(':').length === 3) return time;
      // Otherwise add :00 for seconds
      return time + ':00';
    };
    
    const dataToSubmit = {
      customer_name: formData.customer_name,
      phone: formData.phone,
      people_count: parseInt(formData.people_count),
      date: formData.date,
      start_time: formatTime(formData.start_time),
      end_time: formatTime(formData.end_time),
      comment: formData.comment
    };
    // Note: table_id is handled by parent when multiple tables selected
    // Only include table_id if no pre-selected tables (single table mode)
    if (preSelectedTables.length === 0) {
      dataToSubmit.table_id = formData.table_id;
    }
    onSubmit(dataToSubmit);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Show selected tables if any */}
      {preSelectedTables.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl p-4">
          <h3 className="font-bold text-indigo-900 mb-2">
            📋 Reserving {preSelectedTables.length} Table{preSelectedTables.length > 1 ? 's' : ''}
          </h3>
          <div className="flex flex-wrap gap-2">
            {preSelectedTables.map(table => (
              <span 
                key={table.id}
                className="bg-white px-3 py-1 rounded-lg text-sm font-semibold text-indigo-700 border border-indigo-300"
              >
                {table.name}
              </span>
            ))}
          </div>
          <p className="text-xs text-indigo-600 mt-2">
            This reservation will be created for all selected tables
          </p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Customer Name *</label>
          <input
            type="text"
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
            required
            placeholder="John Doe"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Phone *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="+1 234 567 8900"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Number of People *</label>
          <input
            type="number"
            name="people_count"
            value={formData.people_count}
            onChange={handleChange}
            required
            min="1"
            placeholder="4"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Only show table dropdown if no pre-selected tables */}
        {preSelectedTables.length === 0 && (
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Table *</label>
            <select
              name="table_id"
              value={formData.table_id}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white"
            >
              <option value="">Select a table</option>
              {tables.map(table => (
                <option key={table.id} value={table.id}>
                  {table.name} - {table.room?.name} (Capacity: {table.capacity})
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Date *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Start Time *</label>
          <input
            type="time"
            name="start_time"
            value={formData.start_time}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Duration (hours) *</label>
          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white"
          >
            <option value="0.5">30 minutes</option>
            <option value="1">1 hour</option>
            <option value="1.5">1.5 hours</option>
            <option value="2">2 hours</option>
            <option value="2.5">2.5 hours</option>
            <option value="3">3 hours</option>
            <option value="4">4 hours</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">End Time (Auto-calculated)</label>
          <input
            type="text"
            value={formData.end_time}
            readOnly
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-600 font-medium"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-700">Comment</label>
        <textarea
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          rows="3"
          placeholder="Any special requests or notes..."
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none"
        />
      </div>

      <div className="flex gap-3 justify-end pt-4 border-t-2 border-gray-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 font-semibold transition-all"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          {initialData ? 'Update' : 'Create'} Reservation
        </button>
      </div>
    </form>
  );
}
