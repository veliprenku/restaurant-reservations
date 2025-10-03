# Restaurant Table Reservations System

A full-featured restaurant reservation management system built with Next.js 14, TailwindCSS, and Supabase, featuring a beautiful **monthly calendar view**.

## Features

### 📅 Monthly Calendar View (Home Page)
- **Large responsive calendar** showing the entire month at a glance
- **Color-coded days** based on reservation density:
  - 🟢 **Green** = No reservations (free)
  - 🟡 **Yellow** = Few reservations (1-3)
  - 🔴 **Red** = Many reservations (4+)
- **Reservation count badges** on each day showing the number of bookings
- **Today indicator** with blue ring highlight
- **Selected day indicator** with purple ring highlight
- Navigate between months with Prev/Next buttons
- Quick "Today" button to jump back to current date
- Click any day to view detailed reservations in a side drawer

### 🎯 Day Details Drawer
- **Sliding side panel** appears when clicking a calendar day
- Shows all reservations for the selected date
- Each reservation displayed as a beautifully formatted card with:
  - Time range (start → end)
  - Customer name and phone number
  - Number of people with visual badge
  - Table name and room location
  - Table capacity
  - Special comments/notes (if any)
- **Edit** and **Delete** buttons on each reservation card
- Fully responsive (full width on mobile, 500px sidebar on desktop)
- Close with X button or ESC key

### ➕ Add/Edit Reservations
- **Modal-based form** with smooth animations
- Fields: Customer Name, Phone, Number of People, Date, Start Time, Duration (hours), Comment
- **Table selection** with room and capacity info
- **Auto-calculation** of end time based on Start Time + Duration
- **Smart overlap detection** - prevents double-booking the same table
- Duration options: 30 min, 1h, 1.5h, 2h, 2.5h, 3h, 4h
- Pre-fills selected date when adding from calendar

### 📊 Statistics Widget
- **Real-time stats** displayed above the calendar
- Four gradient cards showing:
  - **Reservations Today** - total bookings for current date
  - **People Today** - expected number of guests
  - **Reserved Tables** - how many tables are booked today
  - **Free Tables** - available tables today
- Updates automatically when data changes

### Manage Tables & Rooms
- Full CRUD operations for rooms and tables
- Assign tables to rooms with capacity settings
- Simple inline editing
- Cascade delete protection warnings

### Reservations List View
- View all reservations across all dates
- Search by customer name or phone
- Sort by date, time, or name
- Edit or delete any reservation
- Export functionality

### Additional Features
- **Export to CSV** - Download reservations for the selected day
- **Responsive design** - Optimized for desktop, iPad, and mobile phones
- **Toast notifications** - Success/error messages with auto-dismiss
- **Clean modern UI** - Smooth animations and transitions
- **Dark mode ready** - Color scheme adapts to system preferences
- **Keyboard shortcuts** - ESC to close modals and drawer

## User Experience Highlights

✨ **Intuitive Navigation**: Click any calendar day to instantly see all reservations  
✨ **Visual Density Indicators**: Quickly identify busy vs quiet days  
✨ **Mobile-First Design**: Fully functional on phones and tablets  
✨ **Fast Performance**: Loads all reservations once, filters client-side  
✨ **No Page Reloads**: Smooth single-page application experience

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS v4
- **Database**: Supabase (PostgreSQL)
- **Language**: JavaScript (React)

## Database Schema

### Tables

**rooms**
```sql
CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL
);
```

**tables**
```sql
CREATE TABLE tables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL
);
```

**reservations**
```sql
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_id UUID REFERENCES tables(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  people_count INTEGER NOT NULL,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Setup Instructions

### 1. Supabase Setup

1. Create a new project on [Supabase](https://supabase.com)
2. Go to the SQL Editor and run the following SQL to create your tables:

```sql
-- Create rooms table
CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL
);

-- Create tables table
CREATE TABLE tables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL
);

-- Create reservations table
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_id UUID REFERENCES tables(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  people_count INTEGER NOT NULL,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_reservations_date ON reservations(date);
CREATE INDEX idx_reservations_table_id ON reservations(table_id);
CREATE INDEX idx_tables_room_id ON tables(room_id);

-- Insert sample data (optional)
INSERT INTO rooms (name) VALUES 
  ('Main Hall'),
  ('Terrace'),
  ('Private Room');

INSERT INTO tables (room_id, name, capacity) VALUES 
  ((SELECT id FROM rooms WHERE name = 'Main Hall'), 'Table 1', 4),
  ((SELECT id FROM rooms WHERE name = 'Main Hall'), 'Table 2', 2),
  ((SELECT id FROM rooms WHERE name = 'Main Hall'), 'Table 3', 6),
  ((SELECT id FROM rooms WHERE name = 'Terrace'), 'Table 4', 4),
  ((SELECT id FROM rooms WHERE name = 'Terrace'), 'Table 5', 8),
  ((SELECT id FROM rooms WHERE name = 'Private Room'), 'Table 6', 10);
```

3. Get your Supabase credentials:
   - Go to Project Settings > API
   - Copy the `Project URL` and `anon/public` key

### 2. Environment Variables

Your `.env.local` file already contains the Supabase credentials. Make sure they are correct:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
restaurant-reservations/
├── app/
│   ├── page.js                 # Calendar view (home page)
│   ├── layout.js               # Root layout
│   ├── globals.css             # Global styles & animations
│   ├── reservations/
│   │   └── page.js            # All reservations list view
│   └── manage/
│       └── page.js            # Manage tables & rooms (CRUD)
├── components/
│   ├── Calendar.js            # Monthly calendar grid
│   ├── DayDrawer.js           # Sliding side panel for day details
│   ├── StatsWidget.js         # Statistics cards
│   ├── ReservationForm.js     # Add/Edit reservation form
│   ├── ReservationsList.js    # List view with search/sort
│   ├── ManageRoomsAndTables.js # CRUD for rooms & tables
│   ├── Modal.js               # Reusable modal component
│   └── Toast.js               # Toast notifications
├── lib/
│   ├── supabase.js            # Supabase client & database functions
│   └── utils.js               # Helper functions (dates, colors, export)
├── .env.local                 # Environment variables
└── supabase-setup.sql         # Database schema & sample data
```

## Usage Guide

### Creating Your First Reservation

1. **Set up tables**: Go to the **Manage** page (⚙️ button) and add rooms and tables
2. **Return to calendar**: Click the home/logo to see the calendar view
3. **Add a reservation**: 
   - Click the "➕ New Reservation" button, OR
   - Click any day on the calendar to open that day, then click "➕ New Reservation"
4. **Fill the form**: Enter customer details, select date/time/table
5. **Submit**: The system will prevent overlapping bookings automatically

### Daily Operations

1. **View the month**: The calendar shows all days with color-coded density
2. **Check a specific day**: Click any date to open the drawer with all reservations
3. **Quick stats**: Glance at the top cards to see today's summary
4. **Export data**: Select a day and click "📥 Export Day" to download CSV
5. **Edit/Delete**: In the day drawer, use the buttons on each reservation card

### Understanding the Calendar

- **Green days**: No reservations, completely free
- **Yellow days**: 1-3 reservations, relatively quiet
- **Red days**: 4+ reservations, busy day
- **Blue ring**: Today's date
- **Purple ring**: Currently selected date
- **Number badge**: Shows exact count of reservations

### Managing the System

- **All Reservations** (📋): View, search, and manage all bookings across all dates
- **Manage Tables** (⚙️): Add/edit/delete rooms and tables
- **Export**: Download reservation data as CSV for reporting or backup

## Color Coding Logic

**Calendar Days:**
- **Green (bg-green-50)**: 0 reservations - completely free
- **Yellow (bg-yellow-50)**: 1-3 reservations - moderate activity
- **Red (bg-red-50)**: 4+ reservations - busy day

**Visual Indicators:**
- **Blue ring**: Current day (today)
- **Purple ring**: Selected day (for viewing details)
- **Number badge**: Exact reservation count on each day

## API Functions

All database operations are in `lib/supabase.js`:

- `getRooms()` - Get all rooms
- `getTables()` - Get all tables with room info
- `getReservationsByDate(date)` - Get reservations for a specific date
## Responsive Design

- **Desktop (>1024px)**: Full calendar grid (7 columns), drawer slides from right (500px)
- **Tablet (768-1024px)**: Optimized calendar with 2-3 stat cards per row
- **Mobile (<768px)**: Single column layout, drawer takes full screen width
- **Touch-friendly**: All interactive elements sized for easy tapping

## Component Architecture

### Calendar Component
- Calculates month grid dynamically
- Handles date selection and navigation
- Aggregates reservation counts per day
- Responsive grid layout (7 columns)

### DayDrawer Component
- Sliding panel with backdrop overlay
- Filters reservations by selected date
- Sorts by start time
- Animated slide-in from right
- ESC key and click-outside to close

### StatsWidget Component
- Real-time calculation from reservations array
- Gradient card design
- Shows today's stats by default
- Displays selected date stats when different

### ReservationForm Component
- Controlled form with validation
- Auto-calculates end time
- Checks for overlaps before submit
- Pre-fills date when providedphone

## Responsive Design

- **Desktop**: Full grid layout with all features visible
- **Tablet (iPad)**: Optimized layout with 2-3 columns
- **Mobile**: Single column with stacked elements

## Future Enhancements

Consider adding:
- User authentication for staff
- Email/SMS notifications to customers
- Table joining for larger parties
- Recurring reservations
- Waitlist management
- QR code check-in
- Analytics dashboard

## Troubleshooting

**Database connection issues:**
- Verify your Supabase credentials in `.env.local`
- Check that your Supabase project is active
- Ensure tables are created with correct schema

**Styling issues:**
- TailwindCSS v4 uses a new format, the `@theme` warning is normal
- Run `npm run dev` to ensure Tailwind is compiling

**Reservation conflicts:**
- The system checks overlaps automatically
- Make sure time formats are consistent (HH:MM:SS)

## License

MIT


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
