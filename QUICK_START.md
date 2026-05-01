# Quick Start Guide - Madrush

## 🚀 Quick Setup (3 Steps)

### 1. Install Libraries
```bash
npm install
```

### 2. Start Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to: `http://localhost:5173`

## 📋 Libraries Installed

The following libraries are automatically installed:

1. **react** & **react-dom** - React framework
2. **react-router-dom** - For page routing
3. **lucide-react** - For icons (LogOut, Package, etc.)
4. **vite** - Fast build tool
5. **@vitejs/plugin-react** - Vite React plugin

## 🎯 Test Credentials

**No real credentials needed!** Just:
- Select a role (Admin/Driver/System User)
- Enter any email (e.g., `admin@test.com`)
- Enter any password (e.g., `123456`)
- Click Login

## 🔑 Key Features

### Admin Dashboard
- Approve Users, Medicines, Drivers
- View pending items in tabs

### System User
- Browse medicines
- Add to cart
- Order with delivery options (10min/30min)
- Add 5% donation option

### Driver
- View pending orders
- Accept orders for delivery

## 📁 File Structure

```
src/
├── pages/          # All page components
├── context/        # State management
├── App.jsx         # Main app & routing
└── main.jsx        # Entry point
```

## ⚡ Commands

- `npm run dev` - Start development
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🐛 Common Issues

**Port busy?** Vite will use next available port (check terminal)

**Module errors?** Run `npm install` again

**Page not loading?** Check console for errors

---

**That's it! You're ready to go! 🎉**

