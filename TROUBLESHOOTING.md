# 🔧 Troubleshooting Guide

## ✅ Fixed: "Error adding reservation" Issue

### Problem
The error was caused by a mismatch between the expected database schema (UUID) and the actual schema (BIGINT).

### Solution Applied

#### 1. **Updated Form Submission** (`app/page.js`)
- Added explicit type conversion for `table_id` and `people_count` to integers
- Added detailed console logging for debugging
- Improved error messages to show actual error details

```javascript
const reservationData = {
  ...data,
  table_id: parseInt(data.table_id),    // Convert to integer
  people_count: parseInt(data.people_count)
};
```

#### 2. **Fixed Overlap Check** (`lib/supabase.js`)
- Simplified the query logic
- Added fallback manual overlap checking
- Better error handling and logging

#### 3. **Created New SQL Setup File**
- `supabase-setup-bigint.sql` - matches your actual schema
- Uses BIGINT for IDs instead of UUID
- Includes proper sample data insertion

---

## 🗄️ Database Schema (Your Version)

```sql
-- Rooms
CREATE TABLE rooms (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL
);

-- Tables
CREATE TABLE tables (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id BIGINT REFERENCES rooms(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  capacity INT NOT NULL
);

-- Reservations
CREATE TABLE reservations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  table_id BIGINT REFERENCES tables(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT,
  people_count INT,
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🚀 How to Test

1. **Open Browser Console** (F12)
2. **Click "New Reservation"**
3. **Fill the form:**
   - Customer Name: Test User
   - Phone: 1234567890
   - People: 4
   - Select a table
   - Pick today's date
   - Choose a time
4. **Submit**
5. **Check Console** for logs:
   - "Form data received:" - shows raw form data
   - "Processed reservation data:" - shows after type conversion
   - "Reservation added successfully:" - shows if it worked

---

## 🐛 Common Issues & Fixes

### Issue 1: "Table is already reserved"
**Cause**: Time overlap with existing reservation  
**Solution**: Choose a different time or table

### Issue 2: Empty error object `{}`
**Cause**: Database permissions or invalid data  
**Fix**: 
1. Check Supabase RLS policies (should allow INSERT)
2. Verify all required fields are filled
3. Check browser console for detailed error

### Issue 3: "Missing Supabase environment variables"
**Cause**: `.env.local` not loaded  
**Fix**: 
1. Restart dev server (`npm run dev`)
2. Verify `.env.local` has correct values

### Issue 4: Tables not loading
**Cause**: Database empty or connection issue  
**Fix**: 
1. Run `supabase-setup-bigint.sql` in Supabase SQL Editor
2. Check Supabase project is active
3. Verify environment variables

---

## 📊 Checking Database Permissions

If you're still getting errors, check RLS policies:

```sql
-- Check if RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- If RLS is ON, you need policies
-- To temporarily disable for testing:
ALTER TABLE rooms DISABLE ROW LEVEL SECURITY;
ALTER TABLE tables DISABLE ROW LEVEL SECURITY;
ALTER TABLE reservations DISABLE ROW LEVEL SECURITY;

-- OR create permissive policies:
CREATE POLICY "Allow all" ON rooms FOR ALL USING (true);
CREATE POLICY "Allow all" ON tables FOR ALL USING (true);
CREATE POLICY "Allow all" ON reservations FOR ALL USING (true);
```

---

## 🔍 Debug Checklist

- [ ] Database tables created with correct schema
- [ ] Sample data inserted (rooms and tables exist)
- [ ] `.env.local` has correct Supabase URL and key
- [ ] Dev server restarted after env changes
- [ ] Browser console shows detailed logs
- [ ] No RLS blocking inserts (or policies configured)
- [ ] Table dropdown shows available tables
- [ ] Date and time fields are filled

---

## 📝 Testing Workflow

### 1. Verify Database Setup
```sql
-- In Supabase SQL Editor
SELECT * FROM rooms;
SELECT * FROM tables;
SELECT * FROM reservations;
```

Should see:
- At least 1 room
- At least 1 table with room_id
- Reservations may be empty (that's ok)

### 2. Test Adding Room
1. Go to "Manage Tables"
2. Add a room: "Test Room"
3. Should see success toast

### 3. Test Adding Table
1. Stay in "Manage Tables"
2. Add table: name="Test Table", room="Test Room", capacity=4
3. Should see success toast

### 4. Test Adding Reservation
1. Go to home (calendar)
2. Click "New Reservation"
3. Fill all fields
4. Submit
5. Check console for logs
6. Should see success toast
7. Calendar should show new reservation

---

## 🎯 Expected Console Output

**Success:**
```
Form data received: {customer_name: "Test", phone: "123", ...}
Processed reservation data: {table_id: 1, people_count: 4, ...}
Reservation added successfully: {id: 1, customer_name: "Test", ...}
```

**Overlap Error:**
```
Form data received: {...}
Processed reservation data: {...}
[Toast shows: "This table is already reserved for the selected time"]
```

**Database Error:**
```
Form data received: {...}
Processed reservation data: {...}
Error adding reservation: {message: "...", details: "...", hint: "..."}
Error details: "actual error message"
```

---

## 🔄 Reset Everything (If Needed)

```sql
-- CAUTION: This deletes all data!
DROP TABLE IF EXISTS reservations CASCADE;
DROP TABLE IF EXISTS tables CASCADE;
DROP TABLE IF EXISTS rooms CASCADE;

-- Then run supabase-setup-bigint.sql again
```

---

## ✅ Verification Steps

After fixes applied:

1. ✅ Form submits without errors
2. ✅ Reservation appears in calendar
3. ✅ Can click day to see reservation in drawer
4. ✅ Can edit reservation
5. ✅ Can delete reservation
6. ✅ Overlap detection works
7. ✅ All fields save correctly

---

## 🆘 Still Not Working?

Check these in order:

1. **Browser Console** - Any red errors?
2. **Network Tab** - Check API calls to Supabase
3. **Supabase Dashboard** - Go to Table Editor, try manual insert
4. **Environment Variables** - Print them (don't commit!):
   ```javascript
   console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
   console.log('Key exists:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
   ```
5. **Database Logs** - Supabase Dashboard > Logs

---

## 📞 Quick Reference

**Files Changed:**
- ✅ `app/page.js` - Added type conversion & logging
- ✅ `lib/supabase.js` - Fixed overlap check
- ✅ `supabase-setup-bigint.sql` - New schema-matching setup

**What to do now:**
1. Refresh browser (Ctrl+Shift+R)
2. Open console (F12)
3. Try adding a reservation
4. Watch console for detailed logs
5. Success! 🎉

---

Your reservation system should now work perfectly! 🚀
