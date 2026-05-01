# Complete File Structure

```
madrush/
│
├── src/
│   ├── pages/
│   │   ├── Login.jsx                    # Login page with 3 role options
│   │   ├── Login.css                    # Login page styles
│   │   ├── AdminDashboard.jsx           # Admin dashboard with approval functions
│   │   ├── AdminDashboard.css           # Admin dashboard styles
│   │   ├── Medicines.jsx                # Medicines browsing page
│   │   ├── Medicines.css                # Medicines page styles
│   │   ├── Orders.jsx                   # Order placement page
│   │   ├── Orders.css                   # Orders page styles
│   │   ├── DriverDashboard.jsx          # Driver dashboard
│   │   ├── DriverDashboard.css          # Driver dashboard styles
│   │   ├── UserDashboard.jsx            # User order history
│   │   └── UserDashboard.css            # User dashboard styles
│   │
│   ├── context/
│   │   ├── AuthContext.jsx              # Authentication context
│   │   └── AppContext.jsx               # Application state context
│   │
│   ├── App.jsx                          # Main app component with routing
│   ├── App.css                          # App styles
│   ├── main.jsx                         # Entry point
│   └── index.css                        # Global styles
│
├── index.html                           # HTML template
├── vite.config.js                       # Vite configuration
├── package.json                         # Dependencies and scripts
├── .gitignore                          # Git ignore file
│
├── README.md                           # Project documentation
├── INSTALLATION.md                     # Detailed installation guide
├── QUICK_START.md                      # Quick start guide
├── PROJECT_SUMMARY.md                  # Complete project summary
└── FILE_STRUCTURE.md                   # This file
```

## File Count Summary

- **Total Files**: 25+
- **React Components**: 11
- **CSS Files**: 7
- **Context Files**: 2
- **Configuration Files**: 3
- **Documentation Files**: 5

## Key Files Explained

### Entry Points
- `index.html` - HTML entry point
- `src/main.jsx` - React entry point
- `src/App.jsx` - Main app component with routing

### Pages (All in `src/pages/`)
- **Login.jsx** - Authentication page
- **AdminDashboard.jsx** - Admin approval interface
- **Medicines.jsx** - Medicine browsing and cart
- **Orders.jsx** - Order placement with delivery options
- **DriverDashboard.jsx** - Driver order view
- **UserDashboard.jsx** - User order history

### State Management (`src/context/`)
- **AuthContext.jsx** - Handles user authentication
- **AppContext.jsx** - Manages app-wide state (users, medicines, orders, drivers)

### Configuration
- `vite.config.js` - Vite build configuration
- `package.json` - Dependencies and npm scripts
- `.gitignore` - Files to ignore in git

### Documentation
- `README.md` - Project overview
- `INSTALLATION.md` - Step-by-step installation
- `QUICK_START.md` - Quick reference
- `PROJECT_SUMMARY.md` - Feature summary
- `FILE_STRUCTURE.md` - This file

## Component Hierarchy

```
App
├── AuthProvider
│   └── AppProvider
│       └── Router
│           └── Routes
│               ├── Login
│               ├── AdminDashboard
│               ├── Medicines
│               ├── Orders
│               ├── DriverDashboard
│               └── UserDashboard
```

## Data Flow

1. **User Login** → AuthContext
2. **App State** → AppContext
3. **LocalStorage** → Persists data
4. **Components** → Read/Write to contexts

## Routes

- `/login` - Login page
- `/admin` - Admin dashboard (admin only)
- `/driver` - Driver dashboard (driver only)
- `/medicines` - Medicines page (user/admin)
- `/orders` - Order placement (user/admin)
- `/user-dashboard` - User orders (user/admin)
- `/` - Redirects based on role

