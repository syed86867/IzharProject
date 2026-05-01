# Madrush - Complete Installation Guide

## Step-by-Step Installation Instructions

### Prerequisites
- Node.js (v16 or higher) installed on your system
- npm or yarn package manager

### Step 1: Install Dependencies

Open your terminal/command prompt in the project directory and run:

```bash
npm install
```

This will install all required libraries:
- react & react-dom
- react-router-dom (for routing)
- lucide-react (for icons)
- vite (build tool)
- @vitejs/plugin-react (Vite React plugin)

### Step 2: Start Development Server

After installation completes, start the development server:

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or another port if 5173 is busy)

### Step 3: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

You will see the login page with 3 options:
- Login as Admin
- Login as Driver  
- Login as System User

### Step 4: Testing the Application

#### Admin Login:
- Select "Admin" role
- Enter any email and password
- Click Login
- You'll see the Admin Dashboard with 3 tabs:
  - Pending Users (2 sample users)
  - Pending Medicines (2 sample medicines)
  - Pending Drivers (2 sample drivers)
- Click "Approve" or "Reject" buttons to manage approvals

#### System User Login:
- Select "System User" role
- Enter any email and password
- Click Login
- You'll see the Medicines page
- Browse available medicines
- Add medicines to cart
- Click "Proceed to Checkout"
- Fill in delivery address and phone
- Select delivery option (10 min or 30 min)
- Optionally add 5% donation
- Place order

#### Driver Login:
- Select "Driver" role
- Enter any email and password
- Click Login
- You'll see available orders to accept

## Project Structure

```
madrush/
├── src/
│   ├── components/          # Reusable components (if needed)
│   ├── context/             # Context API for state management
│   │   ├── AuthContext.jsx  # Authentication context
│   │   └── AppContext.jsx   # Application state context
│   ├── pages/               # Page components
│   │   ├── Login.jsx        # Login page
│   │   ├── AdminDashboard.jsx
│   │   ├── Medicines.jsx
│   │   ├── Orders.jsx
│   │   ├── DriverDashboard.jsx
│   │   └── UserDashboard.jsx
│   ├── App.jsx              # Main app component with routing
│   ├── App.css
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies and scripts
└── README.md                # Project documentation
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features Implemented

✅ **Multi-Role Authentication**
- Login as Admin, Driver, or System User
- Role-based routing and access control

✅ **Admin Dashboard**
- Approve/Reject new users
- Approve/Reject uploaded medicines
- Approve/Reject registered drivers
- Tabbed interface for easy navigation

✅ **Medicines Section**
- Display medicines with name, formula, price, and icons
- Add to cart functionality
- Shopping cart sidebar
- Quantity management

✅ **Order System**
- Two delivery options:
  - Standard Delivery: 30 minutes (Rs. 50)
  - Express Delivery: 10 minutes (Rs. 100)
- Optional 5% donation on order total
- Order summary with itemized breakdown
- Address and phone number collection

✅ **State Management**
- Context API for global state
- LocalStorage persistence
- Real-time updates across components

## Notes

- All data is stored in localStorage (for demo purposes)
- In production, connect to a backend API
- Authentication is simplified (no real backend validation)
- Icons are emoji-based (can be replaced with image URLs)

## Troubleshooting

**Port already in use:**
- Vite will automatically use the next available port
- Check terminal output for the actual port number

**Dependencies not installing:**
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

**Build errors:**
- Make sure you're using Node.js v16 or higher
- Clear cache: `npm cache clean --force`

## Next Steps for Production

1. Connect to a backend API (Node.js, Python, etc.)
2. Implement real authentication with JWT tokens
3. Add database (MongoDB, PostgreSQL, etc.)
4. Add image upload for medicine icons
5. Implement payment gateway integration
6. Add email notifications
7. Add real-time order tracking
8. Add driver location tracking

