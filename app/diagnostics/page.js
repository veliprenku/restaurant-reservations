'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function DiagnosticPage() {
  const [status, setStatus] = useState({
    envVars: false,
    connection: false,
    rooms: false,
    tables: false,
    tableColumns: false,
    error: null
  });

  useEffect(() => {
    runDiagnostics();
  }, []);

  const runDiagnostics = async () => {
    const results = {
      envVars: false,
      connection: false,
      rooms: false,
      tables: false,
      tableColumns: false,
      error: null,
      details: {}
    };

    try {
      // Check 1: Environment variables
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        results.envVars = true;
        results.details.supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      } else {
        results.error = 'Missing environment variables';
      }

      // Check 2: Connection
      const { data: testData, error: testError } = await supabase.from('rooms').select('count');
      if (!testError) {
        results.connection = true;
      } else {
        results.error = `Connection error: ${testError.message}`;
      }

      // Check 3: Rooms exist
      const { data: rooms, error: roomError } = await supabase.from('rooms').select('*');
      if (!roomError && rooms) {
        results.rooms = rooms.length > 0;
        results.details.roomCount = rooms.length;
        results.details.roomNames = rooms.map(r => r.name).join(', ');
      }

      // Check 4: Tables exist
      const { data: tables, error: tableError } = await supabase.from('tables').select('*');
      if (!tableError && tables) {
        results.tables = tables.length > 0;
        results.details.tableCount = tables.length;
      }

      // Check 5: Tables have new columns
      const { data: sampleTable } = await supabase.from('tables').select('position_x, position_y, width, height').limit(1);
      if (sampleTable && sampleTable.length > 0) {
        results.tableColumns = 'position_x' in sampleTable[0];
        results.details.hasPositionColumns = results.tableColumns;
      }

    } catch (error) {
      results.error = error.message;
    }

    setStatus(results);
  };

  const StatusIcon = ({ ok }) => ok ? '✅' : '❌';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          🔍 System Diagnostics
        </h1>

        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <div className="flex items-center gap-4 pb-4 border-b">
            <StatusIcon ok={status.envVars} />
            <div>
              <h3 className="font-bold text-lg">Environment Variables</h3>
              <p className="text-sm text-gray-600">
                {status.envVars 
                  ? `✓ Connected to: ${status.details.supabaseUrl?.substring(0, 30)}...`
                  : '✗ Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pb-4 border-b">
            <StatusIcon ok={status.connection} />
            <div>
              <h3 className="font-bold text-lg">Supabase Connection</h3>
              <p className="text-sm text-gray-600">
                {status.connection ? '✓ Successfully connected' : '✗ Cannot connect to Supabase'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pb-4 border-b">
            <StatusIcon ok={status.rooms} />
            <div>
              <h3 className="font-bold text-lg">Rooms Table</h3>
              <p className="text-sm text-gray-600">
                {status.rooms 
                  ? `✓ Found ${status.details.roomCount} room(s): ${status.details.roomNames}`
                  : '✗ No rooms found - add rooms in /manage'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pb-4 border-b">
            <StatusIcon ok={status.tables} />
            <div>
              <h3 className="font-bold text-lg">Tables Table</h3>
              <p className="text-sm text-gray-600">
                {status.tables 
                  ? `✓ Found ${status.details.tableCount} table(s)`
                  : '✗ No tables found - add tables in /manage'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pb-4 border-b">
            <StatusIcon ok={status.tableColumns} />
            <div>
              <h3 className="font-bold text-lg">Floor Plan Columns</h3>
              <p className="text-sm text-gray-600">
                {status.tableColumns 
                  ? '✓ Migration complete - position_x, position_y, width, height exist'
                  : '✗ Migration needed - run migration-add-floor-plan.sql'}
              </p>
            </div>
          </div>

          {status.error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
              <h3 className="font-bold text-red-700 mb-2">❌ Error Detected</h3>
              <pre className="text-sm text-red-600 whitespace-pre-wrap">{status.error}</pre>
            </div>
          )}

          <div className="pt-4 flex gap-4">
            <button
              onClick={runDiagnostics}
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 font-semibold shadow-lg"
            >
              🔄 Re-run Diagnostics
            </button>
            <a
              href="/floor-plan"
              className="px-6 py-3 border-2 border-indigo-200 text-indigo-600 rounded-xl hover:bg-indigo-50 font-semibold"
            >
              Go to Floor Plan →
            </a>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold mb-4">📋 Setup Checklist</h2>
          <ol className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="font-bold">1.</span>
              <div>
                <strong>Run Migration:</strong> Open Supabase SQL Editor and run <code className="bg-gray-100 px-2 py-1 rounded">migration-add-floor-plan.sql</code>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold">2.</span>
              <div>
                <strong>Add Rooms:</strong> Go to <a href="/manage" className="text-indigo-600 underline">/manage</a> and create at least one room
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold">3.</span>
              <div>
                <strong>Add Tables:</strong> In <a href="/manage" className="text-indigo-600 underline">/manage</a>, create tables and assign them to rooms
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold">4.</span>
              <div>
                <strong>Arrange Layout:</strong> Go to <a href="/floor-plan" className="text-indigo-600 underline">/floor-plan</a> and click "Edit Layout" to position tables
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
