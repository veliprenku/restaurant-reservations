# 🍽️ Restaurant Floor Plan System

## 🎯 New Features

### **Interactive Floor Plan View** (Main View)
- **Visual table layout** showing all tables positioned like in your restaurant
- **Real-time status**: Green (available), Amber (upcoming), Red (occupied)
- **Multi-select tables**: Click to select multiple tables for group reservations
- **Current occupancy**: See who's sitting now or who's next on each table
- **Room navigation**: Switch between SALA KRYESORE, BAR, TERASA, TERASA 2, KATI 2

### **Desktop/Tablet Features** 
- 📐 **Edit Mode**: Drag & drop tables to reposition them
- 📏 **Resize tables**: Adjust table size to match your restaurant layout
- 🎨 **Visual floor plan**: Grid pattern for easy positioning
- 💾 **Auto-save**: Table positions saved to database automatically

### **Mobile Features**
- 🔍 **Search tables**: Quick filter by table name or room
- 📱 **List view**: Clean card-based interface optimized for mobile
- 📅 **Today's schedule**: See all reservations for each table
- ✅ **Multi-select**: Select multiple tables for group bookings

### **Smart Reservation System**
- ⏰ **Time-based status**: Automatically shows current and upcoming reservations
- 🚫 **Visual blocking**: Red tables show occupied, preventing double-booking
- 👥 **Multi-table bookings**: Reserve multiple tables for large groups
- 📊 **Capacity info**: Each table shows max capacity

---

## 🗂️ Views

### 1. **Floor Plan** (Main - Desktop/Tablet)
- `/floor-plan` or `/` (default)
- Interactive drag-and-drop layout
- Real-time table status
- Multi-select for reservations

### 2. **Table List** (Main - Mobile)
- Automatically switches on mobile devices
- Search and filter functionality
- Touch-optimized card interface

### 3. **Calendar View** (Secondary)
- `/calendar`
- Monthly calendar grid
- Day-by-day reservation view
- Export to CSV

### 4. **Manage** (Admin)
- `/manage`
- Add/edit rooms and tables
- Bulk operations
- Table configuration

---

## 🚀 Quick Start

### First Time Setup

1. **Run the migration** (if you have existing data):
```sql
-- In Supabase SQL Editor, run:
c:\restaurant-reservations\migration-add-floor-plan.sql
```

2. **OR create fresh database**:
```sql
-- In Supabase SQL Editor, run:
c:\restaurant-reservations\supabase-setup-bigint.sql
```

3. **Start the app**:
```bash
npm run dev
```

4. **Go to Floor Plan**:
   - Opens automatically at `http://localhost:3000`
   - Redirects to `/floor-plan`

---

## 📐 How to Use Floor Plan

### **Arranging Tables** (Desktop/Tablet Only)

1. Click **"📐 Edit Layout"** button in header
2. **Drag tables** to position them like your restaurant layout
3. **Resize** by dragging corners/edges
4. Positions **auto-save** when you release
5. Click **"✓ Done Editing"** when finished

### **Creating Reservations**

#### Desktop/Tablet:
1. **Click tables** to select them (multiple allowed)
2. Selected tables show blue ring with ✓ checkmark
3. Click **"+ New Reservation"** button
4. Fill in customer details
5. Submit - creates reservation for ALL selected tables

#### Mobile:
1. **Search** for table if needed
2. **Tap tables** to select (multiple allowed)
3. Selected tables show blue ring
4. Tap **"+ New Reservation"**
5. Fill form and submit

### **Understanding Table Colors**

| Color | Status | Meaning |
|-------|--------|---------|
| 🟢 Green | Available | Free now, no upcoming reservations |
| 🟡 Amber | Upcoming | Free now, reservation within 2 hours |
| 🔴 Red | Occupied | Currently has a guest seated |

### **Table Information Display**

Each table shows:
- **Table name** (e.g., "RES-29", "kamarieri RESTORAN14")
- **Capacity** (e.g., "Cap: 4")
- **Current guest** or **next reservation** (if any)
- **Reservation time** (if occupied/upcoming)

---

## 🏗️ Database Schema

### New Columns in `tables` table:

```sql
position_x   NUMERIC DEFAULT 0    -- X coordinate on floor plan
position_y   NUMERIC DEFAULT 0    -- Y coordinate on floor plan  
width        NUMERIC DEFAULT 150  -- Table width in pixels
height       NUMERIC DEFAULT 100  -- Table height in pixels
shape        TEXT DEFAULT 'rectangle' -- Table shape (future feature)
rotation     NUMERIC DEFAULT 0    -- Rotation angle (future feature)
```

---

## 📱 Responsive Behavior

| Screen Size | View | Features |
|------------|------|----------|
| Desktop (>1024px) | Floor Plan | Drag & drop, resize, full layout |
| Tablet (768-1024px) | Floor Plan | Drag & drop, resize, full layout |
| Mobile (<768px) | List View | Search, cards, touch-optimized |

**Auto-detection**: App automatically switches between floor plan and list view based on screen width.

---

## 🎨 Room Management

### Current Rooms:
- SALA KRYESORE (Main Hall)
- BAR
- TERASA (Terrace 1)
- TERASA 2 (Terrace 2)
- KATI 2 (Floor 2)

### Adding New Rooms:
1. Go to `/manage`
2. Click "New Room"
3. Name it (e.g., "Outdoor Patio", "VIP Section")
4. Tables in new room start at default positions
5. Switch to room in floor plan and arrange

---

## ⚙️ Configuration

### Default Table Positions:
When you add new tables, they appear at:
- **X**: 100px
- **Y**: 100px  
- **Size**: 150px × 100px

After adding, switch to Edit Mode to position them correctly.

### Migration Auto-arrangement:
The migration script arranges existing tables in a 4-column grid automatically. After running, customize positions in Edit Mode.

---

## 🔄 Workflow Comparison

### Old Workflow (Calendar-based):
1. Open calendar
2. Click a day
3. See list of reservations
4. Create new reservation
5. Select table from dropdown

### New Workflow (Floor Plan):
1. Open floor plan (default)
2. See ALL tables with live status
3. Click table(s) to select
4. Create reservation instantly
5. Visually see restaurant occupancy

**Result**: Faster, more intuitive, visual management! 🎉

---

## 🆘 Troubleshooting

### Tables not showing?
- Check you have tables in the database
- Check room is selected in header
- Verify tables have `room_id` matching selected room

### Can't drag tables?
- Click "📐 Edit Layout" button first
- Only works on desktop/tablet (not mobile)
- Check browser console for errors

### Positions not saving?
- Check internet connection
- Verify Supabase credentials in `.env.local`
- Check browser console for error messages
- Database permissions (RLS) might be blocking

### Mobile shows floor plan instead of list?
- Refresh page
- Check screen width (should auto-switch at 768px)
- Try rotating device to portrait mode

---

## 📊 Status Logic

### Available (Green):
- No reservation at current time
- No reservation in next 2 hours

### Upcoming (Amber):
- No current reservation
- Has reservation starting within 2 hours
- Shows next guest name and time

### Occupied (Red):
- Current time is between `start_time` and `end_time`
- Shows current guest name

**Updates**: Status recalculates every minute automatically.

---

## 🔐 Permissions

If using RLS (Row Level Security), ensure policies allow:

```sql
-- Example policy for public access (testing)
CREATE POLICY "Allow all operations" ON tables
FOR ALL USING (true) WITH CHECK (true);
```

For production, restrict to authenticated users only.

---

## 🎯 Next Steps

1. ✅ Run migration to add new columns
2. ✅ Arrange tables in Edit Mode
3. ✅ Test multi-select reservations
4. ✅ Try on mobile device
5. 🔜 Train staff on new interface
6. 🔜 Customize room layout
7. 🔜 Add more rooms if needed

---

## 📞 Support

**Files to check**:
- `app/floor-plan/page.js` - Main floor plan page
- `components/FloorPlan.js` - Desktop floor plan component
- `components/TableListMobile.js` - Mobile list component
- `lib/supabase.js` - Database operations
- `migration-add-floor-plan.sql` - Database migration

**Common fixes**: See `TROUBLESHOOTING.md`

---

Your restaurant management system is now visual, intuitive, and professional! 🚀✨
