# 🚀 Quick Setup Guide - Floor Plan System

## ⚠️ IMPORTANT: Database Migration Required!

The floor plan system needs new columns in your `tables` table. You must run ONE of these SQL files:

---

## 📋 Setup Steps

### Step 1: Choose Your Setup Method

#### **Option A: You Have Existing Data** (RECOMMENDED)
Run the migration to ADD new columns without losing data:

1. Open **Supabase Dashboard** → **SQL Editor**
2. Copy and paste contents of: `migration-add-floor-plan.sql`
3. Click **Run**
4. ✅ Your existing tables and reservations are preserved

#### **Option B: Fresh Start**
Drop everything and recreate:

1. Open **Supabase Dashboard** → **SQL Editor**  
2. Copy and paste contents of: `supabase-setup-bigint.sql`
3. Click **Run**
4. ⚠️ This will delete all existing data!

---

### Step 2: Verify Database

Run this query to check if migration worked:

```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'tables' 
  AND column_name IN ('position_x', 'position_y', 'width', 'height');
```

Should return 4 rows showing the new columns.

---

### Step 3: Check Environment Variables

Make sure `.env.local` has:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

---

### Step 4: Install Dependencies

```bash
npm install
```

(Already done - `react-rnd` is installed)

---

### Step 5: Start the Server

```bash
npm run dev
```

Open: `http://localhost:3000` (or 3001 if 3000 is busy)

---

## 🐛 Troubleshooting "Internal Server Error"

### Error 1: "Missing Supabase environment variables"

**Fix**: Check `.env.local` exists and has correct values

```bash
# Windows PowerShell
Get-Content .env.local
```

### Error 2: "column 'position_x' does not exist"

**Fix**: You haven't run the migration!

1. Go to Supabase → SQL Editor
2. Run `migration-add-floor-plan.sql`
3. Restart dev server

### Error 3: "relation 'tables' does not exist"

**Fix**: Database not set up at all

1. Go to Supabase → SQL Editor
2. Run `supabase-setup-bigint.sql`
3. Restart dev server

### Error 4: "Cannot read properties of undefined"

**Fix**: Data not loading from database

1. Check Supabase is running (green status)
2. Check you have at least 1 room and 1 table
3. Check RLS policies allow read access

---

## ✅ Quick Test

After setup, you should see:

1. **Home page** (`/`) redirects to `/floor-plan`
2. **Floor plan page** shows room tabs at top
3. **Tables** appear on floor plan with colors:
   - 🟢 Green = Available
   - 🟡 Amber = Upcoming
   - 🔴 Red = Occupied
4. **Click a table** to select it (blue ring appears)
5. **Click "New Reservation"** to create booking

---

## 📊 Sample Data

If you need test data, run this after the migration:

```sql
-- Add sample room
INSERT INTO rooms (name) VALUES ('Main Hall');

-- Add sample tables (replace room_id with actual ID from rooms table)
INSERT INTO tables (room_id, name, capacity, position_x, position_y, width, height)
VALUES 
  (1, 'Table 1', 4, 100, 100, 150, 100),
  (1, 'Table 2', 2, 300, 100, 150, 100),
  (1, 'Table 3', 6, 500, 100, 150, 100);
```

---

## 🔄 Migration Details

The migration adds these columns to `tables`:

| Column | Type | Default | Purpose |
|--------|------|---------|---------|
| position_x | NUMERIC | 0 | X coordinate on floor plan |
| position_y | NUMERIC | 0 | Y coordinate on floor plan |
| width | NUMERIC | 150 | Table width in pixels |
| height | NUMERIC | 100 | Table height in pixels |
| shape | TEXT | 'rectangle' | Table shape (future) |
| rotation | NUMERIC | 0 | Rotation angle (future) |

---

## 🎯 Next Steps After Setup

1. ✅ Verify floor plan loads
2. ✅ Click "📐 Edit Layout" to arrange tables
3. ✅ Drag tables to match your restaurant layout
4. ✅ Resize tables as needed
5. ✅ Click "✓ Done Editing" to save
6. ✅ Test creating a reservation

---

## 📱 Mobile Testing

On mobile devices:
- Floor plan automatically switches to **list view**
- Use **search bar** to filter tables
- **Tap tables** to select them
- Everything else works the same!

---

## 🆘 Still Getting Errors?

1. **Check browser console** (F12) for JavaScript errors
2. **Check terminal** for server errors
3. **Check Supabase logs** in dashboard
4. **Verify all files exist**:
   - `app/floor-plan/page.js`
   - `components/FloorPlan.js`
   - `components/TableListMobile.js`

5. **Try clearing Next.js cache**:
```bash
Remove-Item .next -Recurse -Force
npm run dev
```

---

## 📞 Common Error Messages

| Error | Cause | Fix |
|-------|-------|-----|
| "Missing Supabase environment variables" | No `.env.local` | Create file with Supabase credentials |
| "column 'position_x' does not exist" | Migration not run | Run `migration-add-floor-plan.sql` |
| "No tables in this room" | Empty database | Add rooms and tables in `/manage` |
| "Cannot read properties of undefined (reading 'id')" | No room selected | Wait for data to load or add rooms |
| "Failed to fetch" | Supabase offline | Check Supabase project status |

---

Your floor plan system should now be working! 🎉

Open `http://localhost:3001` and you should see your restaurant floor plan!
