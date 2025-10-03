# 🚀 Quick Setup - Floor Plan System

## ⚡ 5-Minute Setup

### Step 1: Database Migration
Open Supabase SQL Editor and run **ONE** of these:

#### Option A: If you have existing data
```sql
-- Run: migration-add-floor-plan.sql
-- This adds new columns and arranges tables in a grid
```

#### Option B: Fresh start
```sql  
-- Run: supabase-setup-bigint.sql
-- This creates everything from scratch with sample data
```

### Step 2: Install Dependencies
```bash
npm install react-rnd
```

### Step 3: Start App
```bash
npm run dev
```

### Step 4: Open Browser
```
http://localhost:3000
```

**✅ Done!** You'll see the floor plan automatically.

---

## 📱 First Use

### On Desktop/Tablet:
1. **Click "📐 Edit Layout"**
2. **Drag tables** to match your restaurant
3. **Resize** as needed
4. **Click "✓ Done Editing"**
5. **Select tables** → **"+ New Reservation"**

### On Mobile:
1. **Search** for table
2. **Tap** to select
3. **"+ New Reservation"**

---

## 🎯 Key Features at a Glance

| Feature | Desktop | Mobile |
|---------|---------|--------|
| Visual floor plan | ✅ | ❌ |
| Drag & drop tables | ✅ | ❌ |
| Search tables | ✅ | ✅ |
| Multi-select | ✅ | ✅ |
| Real-time status | ✅ | ✅ |
| Create reservations | ✅ | ✅ |

---

## 🎨 Status Colors

- 🟢 **Green** = Available now
- 🟡 **Amber** = Reservation within 2 hours
- 🔴 **Red** = Currently occupied

---

## 📍 Navigation

- `/` or `/floor-plan` - Main floor plan view
- `/calendar` - Monthly calendar view
- `/reservations` - All reservations list
- `/manage` - Add/edit rooms & tables

---

## 🔧 Troubleshooting

**Tables not showing?**
→ Check you selected a room in the header tabs

**Can't drag?**
→ Click "📐 Edit Layout" button first

**Error creating reservation?**
→ See `TROUBLESHOOTING.md`

---

That's it! Your visual restaurant management system is ready! 🎉

For detailed guide, see `FLOOR_PLAN_GUIDE.md`
