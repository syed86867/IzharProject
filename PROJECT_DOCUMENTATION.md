# Madrush — End-to-End Project Documentation

This document describes the **Madrush** medicine delivery platform: architecture, frontend, backend (Supabase), data flows, setup, and SQL scripts.

---

## 1. High-level overview

**Madrush** is a web app where:

- **Customers** browse medicines, add to cart, and place orders (no login required for ordering).
- **Pharmacies** (`role: user`) manage inventory after admin approval.
- **Riders / drivers** (`role: driver`) accept orders and update delivery status after admin approval.
- **Admins** (`role: admin`) approve pharmacies and riders, view orders, donations, and registered entities.

**Important:** There is **no custom Node/Express server**. The “backend” is **Supabase** (PostgreSQL + REST API). The React app talks to Supabase using the **anon (publishable) key** from the browser.

---

## 2. Technology stack

| Layer | Technology |
|--------|------------|
| UI | React 18 |
| Build / dev server | Vite 5 |
| Routing | React Router v6 |
| Styling | Tailwind CSS + inline styles on many pages |
| Animation | Framer Motion |
| Icons | Lucide React |
| Global client state (cart, favorites, emergency mode) | Zustand + `persist` (localStorage) |
| Auth/session storage | `localStorage` (`madrush_session`) + bcryptjs for password verify/hash |
| Database & API | Supabase (`@supabase/supabase-js`) |

---

## 3. Repository structure (frontend)

```
src/
├── App.jsx                 # Routes + PrivateRoute wrapper
├── main.jsx                # React entry
├── index.css               # Tailwind + global layout (scroll fix)
├── lib/
│   └── supabaseClient.js   # createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
├── context/
│   ├── AuthContext.jsx     # login, signup, logout, session
│   └── AppContext.jsx      # medicines, orders, pending orders, approvals, analytics, etc.
├── store/
│   └── useAppStore.js      # Zustand: cart, favorites, emergency mode
└── pages/
    ├── Landing.jsx         # Home, Track Order modal
    ├── Login.jsx
    ├── Signup.jsx
    ├── CustomerMedicines.jsx   # Public catalog + checkout
    ├── MedicineDetail.jsx
    ├── AdminDashboard.jsx
    ├── UserDashboard.jsx       # Pharmacy dashboard
    └── DriverDashboard.jsx
```

**SQL / setup files** (run in Supabase SQL Editor as needed):

- `supabase_users_table.sql` — base `users` table
- `supabase_orders_tables.sql` — `orders`, `order_items`
- `supabase_medicines_columns.sql` / `supabase_medicines_rls_fix.sql` — medicines columns + RLS off
- `supabase_orders_add_driver_columns.sql` — `driver_id`, `driver_name`, timestamps on `orders`
- `supabase_order_items_columns.sql` — analytics columns on `order_items`
- `supabase_pharmacies_donations_setup.sql` — `pharmacies`, `donations`, optional profiles drop
- `supabase_admin_reset.sql` — reset/create admin user (see file for current credentials)
- `supabase_sample_medicines.sql` — seed medicines
- Others: `supabase_backfill_donations.sql`, `supabase_donations_disable_rls.sql`, etc.

---

## 4. Environment variables

Create `.env` in the project root (see `.env.example`):

```env
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<supabase_anon_or_publishable_key>
```

Vite only exposes variables prefixed with `VITE_`. After changing `.env`, **restart** `npm run dev`.

**“Failed to fetch” on login** usually means: wrong project folder, missing/wrong env vars, network block, or Supabase project paused — not wrong password.

---

## 5. How to run locally

```bash
cd "d:\NewProject\Izhar project"
npm install
npm run dev
```

Open **http://localhost:5173** (or the port Vite prints).

Production build:

```bash
npm run build
npm run preview
```

---

## 6. Routing & access control

| Path | Page | Access |
|------|------|--------|
| `/` | Landing | Public |
| `/medicines` | Customer catalog + cart | Public |
| `/medicines/:id` | Medicine detail | Public |
| `/login` | Login | Public (redirects if already logged in) |
| `/signup` | Signup | Public |
| `/admin` | Admin dashboard | `role === 'admin'` |
| `/driver` | Driver dashboard | `role === 'driver'` |
| `/user-dashboard` | Pharmacy dashboard | `role === 'user'` or `'pharmacy'` |
| `*` | Redirect to `/` | — |

`PrivateRoute` (`App.jsx`): if no user → `/login`; if role not in `allowedRoles` → `/`.

---

## 7. Authentication (frontend + Supabase)

### 7.1 Flow

1. **Signup** (`AuthContext.signup`): inserts a row into `public.users` with `password_hash` from **bcryptjs** (10 rounds). Pharmacy and driver start with `approved: false` (pending admin). Admin self-signup is **blocked** in code.
2. **Login** (`AuthContext.login`): `select * from users where username ilike ...`, then `bcrypt.compareSync` on `password_hash`. If `user` or `driver` and `approved === false`, login is rejected with “Admin approval pending.”
3. **Session**: successful login stores a **public** user object in `localStorage` key `madrush_session` (no password stored).

### 7.2 Login identifier

Login matches **`users.username`** (case-insensitive `ilike`). If the UI label says “Email” but the DB stores login in `username`, use the **username** value (e.g. `izhar shah`), not necessarily the email, unless you also implement email-based lookup.

---

## 8. Backend: Supabase (PostgreSQL)

There is **no** separate REST server in this repo. All persistence goes through Supabase tables.

### 8.1 Core tables (conceptual)

- **`users`** — accounts: `username`, `password_hash`, `name`, `phone`, `role`, `approved`, optional `pharmacy_name`, `location`, `pharmacy_license`, optional `email`, etc.
- **`medicines`** — catalog: name, formula, price, icon, stock, `pharmacy_name`, `uploaded_by_username`, etc.
- **`orders`** — one row per accepted/processed order in DB (after rider accepts); includes totals, `status`, `driver_id`, `driver_name`, timestamps, etc.
- **`order_items`** — line items per order; includes `medicine_name`, `pharmacy_name`, `uploaded_by_username` for pharmacy analytics.
- **`pharmacies`** — optional mirror of approved pharmacy users (filled on approve).
- **`donations`** — rows when an order with donation is accepted (and/or backfilled from `orders`).

Other tables may exist in your project (`favorites`, etc.) but are not required by the current app code paths described here.

### 8.2 RLS (Row Level Security)

For the app to work from the browser with **only the anon key**, tables used by the client typically need **RLS disabled** or policies that allow anon read/write. Your project uses `DISABLE ROW LEVEL SECURITY` in several SQL scripts for `orders`, `order_items`, `medicines`, etc. **Donations** may need `supabase_donations_disable_rls.sql` if the Admin donations tab stays empty while data exists in the table.

---

## 9. Order lifecycle (critical business logic)

### 9.1 Customer places order

- Implemented in **`CustomerMedicines.jsx`** → **`AppContext.addOrder`**.
- Order is **not** inserted into Supabase immediately.
- It is appended to **`pendingOrders`** and saved under localStorage key **`madrush_pending_orders`**.
- Cart is cleared via Zustand; optional **order confirmation card** shows **Order ID** and summary.

### 9.2 Admin / driver see pending orders

- **Admin** merges `pendingOrders` + `orders` (from DB) for the Orders tab.
- **Driver** “Available Orders” lists **`pendingOrders`** only.

**Limitation:** `localStorage` is **per browser**. A customer on device A and an admin/driver on device B **do not** share the same pending queue unless you later move pending orders to Supabase or use a server.

### 9.3 Rider accepts order

- **`AppContext.acceptOrderByRider`**:
  - Decrements medicine stock in Supabase.
  - Inserts into **`orders`** and **`order_items`** with status `accepted` and driver fields.
  - If `donation > 0`, inserts into **`donations`** (if table/columns/RLS allow).
  - Removes the order from `pendingOrders` / localStorage.
  - Calls **`fetchOrders`** to refresh DB-backed orders.

### 9.4 Status updates after accept

- **`updateOrderStatus`** updates **`orders`** in Supabase (`accepted` → `on_the_way` → `delivered`) and updates React state.

### 9.5 Track order (Landing)

- **`trackOrderById`**: first checks **`pendingOrders`**, then **`orders`** + **`order_items`** in Supabase.

---

## 10. Pharmacy dashboard analytics

- **`fetchPharmacyAnalytics`** reads **`order_items`** filtered by `uploaded_by_username` or `pharmacy_name`, then joins **`orders`** to count only **`delivered`** orders for revenue/units/top medicines.
- Requires **`order_items`** columns such as `medicine_name`, `uploaded_by_username`, `pharmacy_name` — apply **`supabase_order_items_columns.sql`** if queries return “column does not exist.”

---

## 11. State management summary

| Data | Where it lives |
|------|----------------|
| Logged-in user | `AuthContext` + `localStorage` `madrush_session` |
| Medicines list | `AppContext` (loaded from Supabase) |
| Pending approvals (users/drivers) | `AppContext` (Supabase) |
| DB orders + items | `AppContext.orders` (Supabase) |
| Pre-accept pending orders | `AppContext.pendingOrders` + `localStorage` `madrush_pending_orders` |
| Donations list (Admin tab) | `AppContext.donations` (Supabase) |
| Cart, favorites, emergency UI | `useAppStore` (Zustand, persisted to `madrush_app_store`) |

---

## 12. Admin user setup

Use **`supabase_admin_reset.sql`** in the Supabase SQL Editor to create/reset the admin row. The script may include:

- `ALTER TABLE users ADD COLUMN IF NOT EXISTS email`
- Delete existing admins / specific username
- `INSERT` with `crypt(..., gen_salt('bf'))` for password **or** ensure your app uses bcrypt consistently

**Always** log in with the **`username`** stored in `users.username` unless you extend login to query by `email`.

---

## 13. Security notes (production)

- **Anon key** in the frontend is public; anyone can read it. For production, use **RLS** with strict policies or a backend that holds the **service role** key.
- Passwords are hashed with bcrypt on the client before insert; verify on login the same way.
- Do not commit real `.env` secrets to git; use `.env.example` only as a template.

---

## 14. Troubleshooting quick reference

| Symptom | Likely cause |
|---------|----------------|
| Failed to fetch | Wrong `.env`, wrong folder, no network, Supabase project paused, or CORS/network block |
| Accept order: missing column | Run `supabase_orders_add_driver_columns.sql` / `supabase_order_items_columns.sql` |
| Donations tab empty but DB has rows | RLS on `donations` — run `supabase_donations_disable_rls.sql` |
| Pharmacy analytics 400 | Missing columns on `order_items` or `pharmacies` |
| Double scrollbar | See `src/index.css` (`#root` as single scroll container) |

---

## 15. Scripts (npm)

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |

---

*Document generated for the Madrush / Izhar project codebase. Update this file when schema or flows change.*
