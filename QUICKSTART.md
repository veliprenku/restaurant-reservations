# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Database Setup (2 minutes)

1. Go to [Supabase](https://supabase.com) and create a new project
2. Wait for the project to initialize
3. Go to **SQL Editor** in the left sidebar
4. Copy the contents of `supabase-setup.sql` from this project
5. Paste and click **Run**
6. ✅ Your database is ready with sample data!

### Step 2: Environment Setup (1 minute)

Your `.env.local` file should already have:
```env
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
```

To get these values:
1. In Supabase, go to **Project Settings** > **API**
2. Copy the **Project URL** → paste as `NEXT_PUBLIC_SUPABASE_URL`
3. Copy the **anon/public** key → paste as `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Step 3: Install & Run (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📱 First Steps After Launch

### 1. Check the Calendar
- You should see a monthly calendar view
- Sample reservations appear as colored days
- Green = free, Yellow = few, Red = many

### 2. Click a Day
- Click any day with reservations
- A drawer slides in from the right
- View all reservation details

### 3. Add a Reservation
- Click "➕ New Reservation" button
- Fill in the form
- Submit → see it appear on the calendar!

### 4. Manage Tables
- Click "⚙️ Manage Tables"
- You'll see sample rooms and tables
- Add/edit/delete as needed

---

## 🎯 Key Features to Try

### Calendar Navigation
- Click **Prev/Next** to change months
- Click **Today** to jump back to current date
- Click any day to see details

### Reservation Management
- **Add**: Click ➕ button or click a day
- **Edit**: Open day drawer → click Edit button
- **Delete**: Open day drawer → click Delete button
- **Export**: Select a day → click 📥 Export Day

### Search & Filter
- Go to "📋 All Reservations"
- Use search bar to find customers
- Sort by date, time, or name

---

## 🎨 Understanding the UI

### Color Codes
| Color | Meaning | Count |
|-------|---------|-------|
| 🟢 Green | Free day | 0 reservations |
| 🟡 Yellow | Moderate | 1-3 reservations |
| 🔴 Red | Busy | 4+ reservations |

### Visual Indicators
- **Blue ring** = Today
- **Purple ring** = Selected day
- **Number badge** = Exact count

### Stats Cards (Top of Page)
1. **Reservations Today** - how many bookings today
2. **People Today** - total expected guests
3. **Reserved Tables** - tables with bookings
4. **Free Tables** - available tables

---

## 🔧 Common Tasks

### Adding a New Table
1. Go to Manage Tables (⚙️)
2. In the "Tables" section on the right
3. Enter: name, select room, capacity
4. Click "Add Table"

### Creating a Room
1. Go to Manage Tables (⚙️)
2. In the "Rooms" section on the left
3. Enter room name
4. Click "Add Room"

### Preventing Double Bookings
The system automatically checks for overlaps!
- Try to book the same table at the same time
- You'll see an error toast
- Adjust time or pick a different table

### Exporting Data
- **Single Day**: Select day → click "📥 Export Day"
- **All Data**: Go to All Reservations → click "Export All"
- Files download as CSV (open in Excel/Google Sheets)

---

## 📱 Mobile Usage

### On Phone
- Calendar becomes single column
- Drawer takes full screen
- Stats cards stack vertically
- All features fully functional

### On Tablet (iPad)
- Calendar shows full 7-column grid
- Drawer is 500px wide sidebar
- Stats show 2 per row
- Perfect for restaurant staff

---

## 🐛 Troubleshooting

### "Error loading data"
- Check your `.env.local` file
- Verify Supabase credentials
- Make sure database tables exist

### Calendar is empty
- Run the SQL setup script
- Check if reservations table has data
- Verify date formats (YYYY-MM-DD)

### Can't add reservation
- Check if table exists
- Verify no time overlap
- Ensure all required fields filled

### Export button disabled
- Select a day with reservations
- Button only works when day has data

---

## 🎓 Next Steps

1. **Customize**: Edit colors, layouts in components
2. **Add Auth**: Integrate Supabase authentication
3. **Email Notifications**: Send confirmations to customers
4. **Analytics**: Add charts for booking trends
5. **Multi-language**: Add i18n support

---

## 💡 Pro Tips

✨ **Keyboard Shortcuts**
- Press `ESC` to close any modal or drawer
- Much faster than clicking X!

✨ **Quick Add**
- Click a specific day on calendar
- Modal opens with that date pre-filled

✨ **Color-Coded Planning**
- Glance at the calendar
- Instantly see your busiest days
- Plan staffing accordingly

✨ **Mobile First**
- Works on any device
- Take reservations on the go
- Check schedule from anywhere

---

## 📞 Support

Having issues? Check:
1. README.md for detailed documentation
2. Code comments for implementation details
3. Supabase docs for database questions

---

## ✅ Quick Checklist

Before going live:
- [ ] Database tables created
- [ ] Environment variables set
- [ ] Sample data loaded (or removed)
- [ ] At least one room created
- [ ] At least one table created
- [ ] Test adding a reservation
- [ ] Test editing a reservation
- [ ] Test deleting a reservation
- [ ] Test export functionality
- [ ] Test on mobile device

---

**Enjoy your restaurant reservation system! 🍽️**
