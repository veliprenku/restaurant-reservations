import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Room CRUD operations
export async function getRooms() {
  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .order('name');
  
  if (error) throw error;
  return data;
}

export async function addRoom(name) {
  const { data, error } = await supabase
    .from('rooms')
    .insert([{ name }])
    .select();
  
  if (error) throw error;
  return data[0];
}

export async function updateRoom(id, name) {
  const { data, error } = await supabase
    .from('rooms')
    .update({ name })
    .eq('id', id)
    .select();
  
  if (error) throw error;
  return data[0];
}

export async function deleteRoom(id) {
  const { error } = await supabase
    .from('rooms')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

// Table CRUD operations
export async function getTables() {
  const { data, error } = await supabase
    .from('tables')
    .select(`
      *,
      room:rooms(id, name)
    `)
    .order('name');
  
  if (error) throw error;
  return data;
}

export async function addTable(tableData) {
  const { data, error } = await supabase
    .from('tables')
    .insert([tableData])
    .select();
  
  if (error) throw error;
  return data[0];
}

export async function updateTable(id, tableData) {
  const { data, error } = await supabase
    .from('tables')
    .update(tableData)
    .eq('id', id)
    .select();
  
  if (error) throw error;
  return data[0];
}

export async function deleteTable(id) {
  const { error } = await supabase
    .from('tables')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

// Reservation CRUD operations
export async function getReservationsByDate(date) {
  const { data, error } = await supabase
    .from('reservations')
    .select(`
      *,
      table:tables(
        id,
        name,
        capacity,
        room:rooms(id, name)
      )
    `)
    .eq('date', date)
    .order('start_time');
  
  if (error) throw error;
  return data;
}

export async function getAllReservations() {
  const { data, error } = await supabase
    .from('reservations')
    .select(`
      *,
      table:tables(
        id,
        name,
        capacity,
        room:rooms(id, name)
      )
    `)
    .order('date', { ascending: false })
    .order('start_time');
  
  if (error) throw error;
  return data;
}

export async function checkReservationOverlap(tableId, date, startTime, endTime, excludeId = null) {
  try {
    // Build query to check for overlapping reservations
    let query = supabase
      .from('reservations')
      .select('id, start_time, end_time')
      .eq('table_id', tableId)
      .eq('date', date);
    
    // Check if the new reservation overlaps with existing ones
    // Overlap occurs when: (StartA < EndB) and (EndA > StartB)
    query = query.or(`start_time.lt.${endTime},end_time.gt.${startTime}`);
    
    if (excludeId) {
      query = query.neq('id', excludeId);
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error('Overlap check error:', error);
      throw error;
    }
    
    // Manual check for overlaps since the query might not work as expected
    const hasOverlap = data.some(reservation => {
      return reservation.start_time < endTime && reservation.end_time > startTime;
    });
    
    return hasOverlap;
  } catch (error) {
    console.error('Error in checkReservationOverlap:', error);
    throw error;
  }
}

export async function addReservation(reservationData) {
  const { data, error } = await supabase
    .from('reservations')
    .insert([reservationData])
    .select(`
      *,
      table:tables(
        id,
        name,
        capacity,
        room:rooms(id, name)
      )
    `);
  
  if (error) throw error;
  return data[0];
}

export async function updateReservation(id, reservationData) {
  const { data, error } = await supabase
    .from('reservations')
    .update(reservationData)
    .eq('id', id)
    .select(`
      *,
      table:tables(
        id,
        name,
        capacity,
        room:rooms(id, name)
      )
    `);
  
  if (error) throw error;
  return data[0];
}

export async function deleteReservation(id) {
  const { error } = await supabase
    .from('reservations')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

export async function searchReservations(searchTerm) {
  const { data, error } = await supabase
    .from('reservations')
    .select(`
      *,
      table:tables(
        id,
        name,
        capacity,
        room:rooms(id, name)
      )
    `)
    .or(`customer_name.ilike.%${searchTerm}%,phone.ilike.%${searchTerm}%`)
    .order('date', { ascending: false })
    .order('start_time');
  
  if (error) throw error;
  return data;
}
