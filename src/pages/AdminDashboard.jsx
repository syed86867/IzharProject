import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faRightFromBracket,
  faBox,
  faTruck,
  faCheck,
  faXmark,
  faHeart,
  faChevronDown,
  faChevronUp,
  faStore,
  faBuilding,
  faGaugeHigh,
  faInbox,
  faArrowsRotate,
} from '@fortawesome/free-solid-svg-icons'

const EmptyState = ({ icon, title, hint }) => (
  <div className="admin-empty">
    <div className="admin-empty-ring">
      <FontAwesomeIcon icon={icon} className="admin-empty-icon" />
    </div>
    <h3 className="admin-empty-title">{title}</h3>
    <p className="admin-empty-hint">{hint}</p>
  </div>
)

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const {
    pendingUsers,
    pendingDrivers,
    registeredPharmacies,
    registeredRiders,
    orders,
    pendingOrders,
    donations,
    fetchDonations,
    approveUser,
    rejectUser,
    approveDriver,
    rejectDriver,
    updateOrderStatus,
    refreshAdminLists,
  } = useApp()

  useEffect(() => {
    refreshAdminLists()
  }, [refreshAdminLists])

  const allOrders = [...pendingOrders, ...orders]

  const [activeTab, setActiveTab] = useState('users')
  const [expandedUser, setExpandedUser] = useState(null)
  const [expandedPharmacy, setExpandedPharmacy] = useState(null)
  const [expandedRider, setExpandedRider] = useState(null)

  const styles = {
    container: {
      minHeight: '100vh',
      fontFamily: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    header: {
      position: 'relative',
      color: 'white',
      padding: '22px 28px 26px',
      overflow: 'hidden',
    },
    headerContent: {
      maxWidth: '1440px',
      width: '100%',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 20,
      flexWrap: 'wrap',
      position: 'relative',
      zIndex: 1,
    },
    headerTitle: { fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.03em', margin: 0, lineHeight: 1.2 },
    headerSubtitle: {
      margin: '6px 0 0',
      fontSize: '0.88rem',
      opacity: 0.88,
      fontWeight: 500,
      maxWidth: 420,
      lineHeight: 1.45,
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      fontSize: '0.9rem',
      fontWeight: 500,
    },
    userPill: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 14px',
      background: 'rgba(255,255,255,0.12)',
      borderRadius: 999,
      border: '1px solid rgba(255,255,255,0.22)',
    },
    userAvatar: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'linear-gradient(145deg, #fff 0%, #e8e4ff 100%)',
      color: '#667eea',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 800,
      fontSize: '0.85rem',
    },
    logoutBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 18px',
      background: 'rgba(255, 255, 255, 0.18)',
      color: 'white',
      borderRadius: 12,
      fontSize: '0.9rem',
      fontWeight: '600',
      border: '1px solid rgba(255,255,255,0.28)',
      cursor: 'pointer',
      backdropFilter: 'blur(8px)',
    },
    content: { maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '24px 20px 48px', boxSizing: 'border-box' },
    tabContent: {
      background: 'rgba(255,255,255,0.92)',
      borderRadius: '20px',
      padding: '28px 32px 36px',
      boxShadow: '0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 24px 48px -12px rgba(15, 23, 42, 0.12)',
      border: '1px solid rgba(148, 163, 184, 0.18)',
      backdropFilter: 'blur(12px)',
      color: '#0f172a',
      position: 'relative',
    },
    sectionTitle: {
      margin: '0 0 8px',
      color: '#0f172a',
      fontSize: '1.35rem',
      fontWeight: '800',
      letterSpacing: '-0.02em',
    },
    sectionLead: {
      margin: '0 0 24px',
      color: '#64748b',
      fontSize: '0.95rem',
      lineHeight: 1.55,
      maxWidth: 640,
    },
    list: { display: 'flex', flexDirection: 'column', gap: '16px' },
    card: {
      display: 'flex',
      flexDirection: 'column',
      padding: '24px',
      border: '1px solid #e2e8f0',
      borderRadius: '14px',
      transition: 'all 0.25s ease',
      cursor: 'pointer',
      background: 'white',
    },
    cardRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      width: '100%',
      flexWrap: 'wrap',
      gap: 16,
    },
    cardDetails: {
      marginTop: 20,
      paddingTop: 20,
      borderTop: '1px solid #e2e8f0',
      width: '100%',
      background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
      borderRadius: '10px',
      padding: '16px 20px',
    },
    cardInfo: { flex: 1, minWidth: 200 },
    cardTitle: { marginBottom: 12, color: '#1e293b', fontSize: '1.25rem', fontWeight: '700' },
    cardText: { margin: '6px 0', color: '#475569', fontSize: '1rem', lineHeight: 1.5 },
    viewDetailsBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '8px 16px',
      background: '#f1f5f9',
      color: '#667eea',
      borderRadius: '10px',
      fontSize: '0.9rem',
      fontWeight: '600',
      border: '1px solid #e2e8f0',
    },
    cardActions: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
    btn: {
      padding: '12px 20px',
      borderRadius: '10px',
      fontSize: '0.95rem',
      fontWeight: '600',
      transition: 'all 0.2s ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: 'pointer',
      border: 'none',
    },
    approveBtn: { background: 'linear-gradient(135deg, #059669, #10b981)', color: 'white', boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)' },
    rejectBtn: { background: 'linear-gradient(135deg, #dc2626, #ef4444)', color: 'white', boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)' },
    editBtn: { background: '#667eea', color: 'white' },
    deleteBtn: { background: '#ef4444', color: 'white' },
    medicineHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' },
    medicineIcon: { fontSize: '1.5rem' },
    editForm: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px', padding: '15px', background: '#f5f5f5', borderRadius: '8px' },
    formInput: { padding: '8px 12px', border: '2px solid #e0e0e0', borderRadius: '6px', fontSize: '0.95rem' },
    formActions: { display: 'flex', gap: '10px', marginTop: '10px' },
    saveBtn: { background: '#10b981', color: 'white', padding: '8px 16px', borderRadius: '6px' },
    cancelBtn: { background: '#666', color: 'white', padding: '8px 16px', borderRadius: '6px' },
    approvedMedicines: { marginTop: '30px' },
    ordersList: { display: 'flex', flexDirection: 'column', gap: '15px' },
    orderCard: {
      padding: '24px',
      border: '1px solid #e2e8f0',
      borderRadius: '14px',
      background: 'white',
      transition: 'all 0.2s ease',
      color: '#334155',
    },
    orderHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid #e2e8f0' },
    orderId: { fontWeight: '600', color: '#333' },
    orderStatus: { padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '500' },
    statusPending: { background: '#fef3c7', color: '#d97706' },
    statusAccepted: { background: '#d1fae5', color: '#059669' },
    statusOnTheWay: { background: '#fef3c7', color: '#b45309' },
    statusDelivered: { background: '#f0f4ff', color: '#667eea' },
  }

  const getOrderStatusStyle = (status) => {
    if (status === 'pending') return styles.statusPending
    if (status === 'accepted') return styles.statusAccepted
    if (status === 'on_the_way') return styles.statusOnTheWay
    if (status === 'delivered') return styles.statusDelivered
    return styles.statusPending
  }

  const getOrderStatusLabel = (status) => {
    if (status === 'pending') return 'Pending'
    if (status === 'accepted') return 'Accepted'
    if (status === 'on_the_way') return 'On way to deliver'
    if (status === 'delivered') return 'Delivered'
    return status || 'Pending'
  }

  const statCards = [
    { key: 'pen-ph', label: 'Pending pharmacies', value: pendingUsers.length, icon: faStore, accent: '#667eea' },
    { key: 'pen-dr', label: 'Pending drivers', value: pendingDrivers.length, icon: faTruck, accent: '#764ba2' },
    { key: 'ord', label: 'Orders', value: allOrders.length, icon: faBox, accent: '#7c6bcf' },
    { key: 'reg-ph', label: 'Registered pharmacies', value: registeredPharmacies.length, icon: faBuilding, accent: '#8b5cf6' },
  ]

  const tabDefs = [
    { id: 'users', icon: faStore, label: 'Pending pharmacies', count: pendingUsers.length },
    { id: 'drivers', icon: faTruck, label: 'Pending drivers', count: pendingDrivers.length },
    { id: 'orders', icon: faBox, label: 'Orders', count: allOrders.length },
    { id: 'donations', icon: faHeart, label: 'Donations', count: null },
    { id: 'pharmacies', icon: faBuilding, label: 'Registered Rx', count: registeredPharmacies.length },
    { id: 'riders', icon: faTruck, label: 'Registered riders', count: registeredRiders.length },
  ]

  const initials = (user?.name || user?.username || '?')
    .split(/\s+/)
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="admin-app" style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&display=swap');
        .admin-app {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }
        .admin-header-bg {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 8px 32px rgba(102, 126, 234, 0.45);
        }
        .admin-header-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.9;
          pointer-events: none;
        }
        .admin-header-bg::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 4px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
          opacity: 0.5;
        }
        .admin-brand-badge {
          width: 48px; height: 48px;
          border-radius: 14px;
          background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          flex-shrink: 0;
        }
        .admin-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 20px;
        }
        @media (max-width: 900px) {
          .admin-stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .admin-stats-grid { grid-template-columns: 1fr; }
        }
        .admin-stat-card {
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 16px 18px;
          border: 1px solid rgba(148, 163, 184, 0.25);
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
          display: flex;
          align-items: flex-start;
          gap: 14px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .admin-stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
        }
        .admin-stat-icon {
          width: 44px; height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.1rem;
          flex-shrink: 0;
        }
        .admin-stat-label { font-size: 0.78rem; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 4px; }
        .admin-stat-value { font-size: 1.65rem; font-weight: 800; color: #0f172a; letter-spacing: -0.03em; line-height: 1.1; }
        .admin-tabs-scroll {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 6px;
          margin-bottom: 18px;
          flex-wrap: nowrap;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .admin-tabs-scroll::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
        .admin-tab {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 18px;
          background: rgba(255,255,255,0.75);
          border: 1px solid rgba(148, 163, 184, 0.35);
          border-radius: 14px;
          font-size: 0.88rem;
          font-weight: 700;
          color: #475569;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .admin-tab:hover {
          border-color: rgba(102, 126, 234, 0.65);
          color: #5b21b6;
          box-shadow: 0 4px 14px rgba(102, 126, 234, 0.2);
        }
        .admin-tab-active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white !important;
          border-color: transparent;
          box-shadow: 0 6px 24px rgba(118, 75, 162, 0.45);
        }
        .admin-tab-active .admin-tab-count { background: rgba(255,255,255,0.22); color: white; }
        .admin-tab-count {
          font-size: 0.72rem;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 999px;
          background: #e2e8f0;
          color: #475569;
        }
        .admin-main-accent {
          position: absolute;
          top: 0; left: 24px; right: 24px;
          height: 3px;
          border-radius: 0 0 6px 6px;
          background: linear-gradient(90deg, #667eea, #764ba2, #a78bfa);
          opacity: 0.95;
        }
        .admin-empty {
          text-align: center;
          padding: 48px 28px 56px;
          border-radius: 16px;
          background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
          border: 1px dashed #cbd5e1;
        }
        .admin-empty-ring {
          width: 88px; height: 88px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: linear-gradient(145deg, #f0f4ff, #ede9fe);
          border: 2px solid #c4b5fd;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(102, 126, 234, 0.2);
        }
        .admin-empty-icon { font-size: 2rem; color: #667eea; opacity: 0.95; }
        .admin-empty-title { margin: 0 0 10px; font-size: 1.15rem; font-weight: 800; color: #334155; }
        .admin-empty-hint { margin: 0; font-size: 0.95rem; color: #64748b; line-height: 1.55; max-width: 400px; margin-left: auto; margin-right: auto; }
        .admin-card:hover { border-color: #c4b5fd; box-shadow: 0 8px 24px rgba(102, 126, 234, 0.14); }
        .admin-btn:hover { transform: translateY(-2px); }
        .admin-order-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
        .admin-refresh-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          background: linear-gradient(135deg, #059669, #10b981);
          color: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.9rem;
          box-shadow: 0 4px 14px rgba(16, 185, 129, 0.35);
        }
        .admin-refresh-btn:hover { filter: brightness(1.05); transform: translateY(-1px); }
      `}</style>

      <header className="admin-header-bg" style={styles.header}>
        <div style={styles.headerContent}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="admin-brand-badge" aria-hidden>
              <FontAwesomeIcon icon={faGaugeHigh} />
            </div>
            <div>
              <h1 style={styles.headerTitle}>Admin dashboard</h1>
              <p style={styles.headerSubtitle}>Approvals, orders, donations, and directory — one control center for Madrush.</p>
            </div>
          </div>
          <div style={styles.userInfo}>
            <div style={styles.userPill}>
              <span style={styles.userAvatar}>{initials}</span>
              <span>{user?.name || user?.username}</span>
            </div>
            <button type="button" onClick={() => { logout(); window.location.href = '/login' }} style={styles.logoutBtn}>
              <FontAwesomeIcon icon={faRightFromBracket} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div style={styles.content}>
        <div className="admin-stats-grid">
          {statCards.map((s) => (
            <div key={s.key} className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: `linear-gradient(145deg, ${s.accent}, ${s.accent}cc)` }}>
                <FontAwesomeIcon icon={s.icon} />
              </div>
              <div>
                <div className="admin-stat-label">{s.label}</div>
                <div className="admin-stat-value">{s.value}</div>
              </div>
            </div>
          ))}
        </div>

        <nav className="admin-tabs-scroll" aria-label="Admin sections">
          {tabDefs.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`admin-tab ${activeTab === t.id ? 'admin-tab-active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              <FontAwesomeIcon icon={t.icon} />
              {t.label}
              {t.count != null && <span className="admin-tab-count">{t.count}</span>}
            </button>
          ))}
        </nav>

        <main style={styles.tabContent}>
          <div className="admin-main-accent" aria-hidden />
          {activeTab === 'users' && (
            <>
              <h2 style={styles.sectionTitle}>Pending pharmacy approvals</h2>
              <p style={styles.sectionLead}>
                New pharmacy signups appear here first. After you approve, they move to <strong>Registered Pharmacies</strong>.
              </p>
              {pendingUsers.length === 0 ? (
                <EmptyState
                  icon={faInbox}
                  title="No pending pharmacies"
                  hint="When a pharmacy signs up, their request will show up here for you to review and approve."
                />
              ) : (
                <div style={styles.list}>
                  {pendingUsers.map((u) => {
                    const isExpanded = expandedUser === u.username
                    return (
                      <div
                        key={u.id}
                        className="admin-card"
                        style={{
                          ...styles.card,
                          ...(isExpanded ? { borderColor: '#a78bfa', boxShadow: '0 8px 28px rgba(102, 126, 234, 0.2)' } : {}),
                        }}
                        onClick={() => setExpandedUser(isExpanded ? null : u.username)}
                      >
                        <div style={styles.cardRow}>
                          <div style={styles.cardInfo}>
                            <h3 style={styles.cardTitle}>{u.name}</h3>
                            <p style={styles.cardText}><strong>Username:</strong> {u.username}</p>
                            <p style={styles.cardText}><strong>Phone:</strong> {u.phone}</p>
                            {isExpanded && (
                              <div style={styles.cardDetails}>
                                <p style={{ ...styles.cardText, fontWeight: 700, marginBottom: 12, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <FontAwesomeIcon icon={faStore} /> Pharmacy Details
                                </p>
                                {u.pharmacy_name && (
                                  <p style={styles.cardText}><strong>Pharmacy:</strong> {u.pharmacy_name}</p>
                                )}
                                {u.location && (
                                  <p style={styles.cardText}><strong>Location:</strong> {u.location}</p>
                                )}
                                {u.pharmacy_license && (
                                  <p style={styles.cardText}><strong>License No:</strong> {u.pharmacy_license}</p>
                                )}
                              </div>
                            )}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                            <span style={styles.viewDetailsBtn}>
                              {isExpanded ? <FontAwesomeIcon icon={faChevronUp} /> : <FontAwesomeIcon icon={faChevronDown} />}
                              {isExpanded ? 'Collapse' : 'View details'}
                            </span>
                            <div style={styles.cardActions} onClick={(e) => e.stopPropagation()}>
                              <button className="admin-btn" style={{ ...styles.btn, ...styles.approveBtn }} onClick={() => approveUser(u.username)}>
                                <FontAwesomeIcon icon={faCheck} /> Approve
                              </button>
                              <button className="admin-btn" style={{ ...styles.btn, ...styles.rejectBtn }} onClick={() => rejectUser(u.username)}>
                                <FontAwesomeIcon icon={faXmark} /> Reject
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'drivers' && (
            <>
              <h2 style={styles.sectionTitle}>Pending driver approvals</h2>
              <p style={styles.sectionLead}>Review rider signups before they can accept deliveries.</p>
              {pendingDrivers.length === 0 ? (
                <EmptyState
                  icon={faTruck}
                  title="No pending drivers"
                  hint="New rider registrations will appear here for approval."
                />
              ) : (
                <div style={styles.list}>
                  {pendingDrivers.map((d) => (
                    <div key={d.id} className="admin-card" style={styles.card}>
                      <div style={styles.cardRow}>
                        <div style={styles.cardInfo}>
                          <h3 style={styles.cardTitle}>{d.name}</h3>
                          <p style={styles.cardText}><strong>Username:</strong> {d.username}</p>
                          <p style={styles.cardText}><strong>Phone:</strong> {d.phone}</p>
                          <p style={styles.cardText}><strong>License:</strong> {d.pharmacy_license ?? d.license ?? '—'}</p>
                        </div>
                        <div style={styles.cardActions}>
                          <button className="admin-btn" style={{ ...styles.btn, ...styles.approveBtn }} onClick={() => approveDriver(d.username)}>
                            <FontAwesomeIcon icon={faCheck} /> Approve
                          </button>
                          <button className="admin-btn" style={{ ...styles.btn, ...styles.rejectBtn }} onClick={() => rejectDriver(d.username)}>
                            <FontAwesomeIcon icon={faXmark} /> Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'orders' && (
              <>
              <h2 style={styles.sectionTitle}>All orders</h2>
              <p style={styles.sectionLead}>Monitor every order from pending through delivered.</p>
              {allOrders.length === 0 ? (
                <EmptyState icon={faBox} title="No orders yet" hint="Customer orders will be listed here once placed." />
              ) : (
                <div style={styles.ordersList}>
                  {allOrders.map((order) => (
                    <div key={order.id} className="admin-order-card" style={styles.orderCard}>
                      <div style={styles.orderHeader}>
                        <div style={styles.orderId}>Order #{order.id}</div>
                        <span style={{ ...styles.orderStatus, ...getOrderStatusStyle(order.status) }}>
                          {getOrderStatusLabel(order.status)}
                        </span>
                      </div>
                      <p><strong>Customer:</strong> {order.customerName}</p>
                      <p><strong>Phone:</strong> {order.phone}</p>
                      <p><strong>Address:</strong> {order.address}</p>
                      <p><strong>Items:</strong> {(order.items || []).map(i => `${i.name} (${i.quantity})`).join(', ')}</p>
                      <p><strong>Total:</strong> Rs. {(order.total || 0).toFixed(2)}</p>
                      {(order.donation || 0) > 0 && (
                        <p style={{ color: '#059669', fontWeight: 600 }}><strong>Donation:</strong> Rs. {order.donation.toFixed(2)}</p>
                      )}
                      <p><strong>Delivery:</strong> {order.deliveryOption === '10min' ? 'Express (10 min)' : 'Standard (30 min)'}</p>
                      {(order.status === 'accepted' || order.status === 'on_the_way' || order.status === 'delivered') && (order.driverName || order.driverId) && (
                        <p style={{ marginTop: 12, padding: '10px 14px', background: 'linear-gradient(135deg, #f0f4ff 0%, #ede9fe 100%)', borderRadius: 10, color: '#667eea', fontWeight: 600 }}>
                          <strong>{order.status === 'delivered' ? 'Delivered by Rider:' : 'Rider:'}</strong> {order.driverName || `ID: ${order.driverId}`}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'donations' && (
            <>
              <h2 style={styles.sectionTitle}>Donation tracking</h2>
              <p style={styles.sectionLead}>Totals from optional checkout donations when riders accept orders.</p>
              <div style={{ marginBottom: '18px' }}>
                <button type="button" className="admin-refresh-btn" onClick={() => fetchDonations()}>
                  <FontAwesomeIcon icon={faArrowsRotate} /> Refresh data
                </button>
              </div>
              {(() => {
                const totalDonations = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0)
                return (
                  <>
                    <div style={{ marginBottom: '24px', padding: '24px', background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)', borderRadius: '14px', border: '1px solid #a7f3d0', boxShadow: '0 2px 12px rgba(16, 185, 129, 0.1)' }}>
                      <div style={{ fontSize: '1.1rem', color: '#065f46', marginBottom: '4px' }}>Total donations collected</div>
                      <div style={{ fontSize: '2rem', fontWeight: 700, color: '#047857' }}>Rs. {totalDonations.toFixed(2)}</div>
                      <div style={{ fontSize: '0.9rem', color: '#047857', marginTop: '4px' }}>{donations.length} donation(s)</div>
                    </div>
                    {donations.length === 0 ? (
                      <p style={styles.emptyState}>No donations yet. Donations are recorded when riders accept orders with 5% donation at checkout.</p>
                    ) : (
                      <div style={styles.ordersList}>
                        {donations.map((d) => (
                          <div key={d.id} className="admin-order-card" style={styles.orderCard}>
                            <div style={styles.orderHeader}>
                              <div style={styles.orderId}>Order #{d.order_id}</div>
                              <span style={{ padding: '6px 12px', background: '#d1fae5', color: '#059669', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 600 }}>
                                Rs. {Number(d.amount || 0).toFixed(2)} donated
                              </span>
                            </div>
                            <p><strong>Customer:</strong> {d.customer_name || '—'}</p>
                            <p><strong>Phone:</strong> {d.customer_phone || '—'}</p>
                            {d.created_at && <p style={{ fontSize: '0.9rem', color: '#64748b' }}>{new Date(d.created_at).toLocaleString()}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )
              })()}
            </>
          )}

          {activeTab === 'pharmacies' && (
            <>
              <h2 style={styles.sectionTitle}>Registered Pharmacies</h2>
              <p style={{ ...styles.cardText, marginTop: -8, marginBottom: 16, color: '#64748b', fontSize: '0.95rem' }}>
                Only <strong>approved</strong> pharmacies are listed here. Pending ones are under <strong>Pending Pharmacies</strong>.
              </p>
              {registeredPharmacies.length === 0 ? (
                <p style={styles.emptyState}>No registered pharmacies yet — check Pending Pharmacies for new signups.</p>
              ) : (
                <div style={styles.list}>
                  {registeredPharmacies.map((p) => {
                    const isExpanded = expandedPharmacy === p.username
                    return (
                      <div
                        key={p.id}
                        className="admin-card"
                        style={{
                          ...styles.card,
                          ...(isExpanded ? { borderColor: '#a78bfa', boxShadow: '0 8px 28px rgba(102, 126, 234, 0.2)' } : {}),
                        }}
                        onClick={() => setExpandedPharmacy(isExpanded ? null : p.username)}
                      >
                        <div style={styles.cardRow}>
                          <div style={styles.cardInfo}>
                            <h3 style={styles.cardTitle}>{p.pharmacy_name || p.name}</h3>
                            <p style={styles.cardText}><strong>Username:</strong> {p.username}</p>
                            <p style={styles.cardText}><strong>Contact:</strong> {p.name}</p>
                            <p style={styles.cardText}><strong>Phone:</strong> {p.phone || '—'}</p>
                            {isExpanded && (
                              <div style={styles.cardDetails}>
                                <p style={{ ...styles.cardText, fontWeight: 700, marginBottom: 12, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <FontAwesomeIcon icon={faStore} /> Pharmacy Details
                                </p>
                                {p.location && (
                                  <p style={styles.cardText}><strong>Location:</strong> {p.location}</p>
                                )}
                                {p.pharmacy_license && (
                                  <p style={styles.cardText}><strong>License No:</strong> {p.pharmacy_license}</p>
                                )}
                                <p style={{ ...styles.cardText, fontSize: '0.85rem', color: '#94a3b8', marginTop: 8 }}>
                                  Registered: {p.created_at ? new Date(p.created_at).toLocaleDateString() : '—'}
                                </p>
                              </div>
                            )}
                          </div>
                          <span style={styles.viewDetailsBtn}>
                            {isExpanded ? <FontAwesomeIcon icon={faChevronUp} /> : <FontAwesomeIcon icon={faChevronDown} />}
                            {isExpanded ? 'Collapse' : 'View details'}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'riders' && (
            <>
              <h2 style={styles.sectionTitle}>Registered Riders</h2>
              {registeredRiders.length === 0 ? (
                <p style={styles.emptyState}>No registered riders yet</p>
              ) : (
                <div style={styles.list}>
                  {registeredRiders.map((r) => {
                    const isExpanded = expandedRider === r.username
                    return (
                      <div
                        key={r.id}
                        className="admin-card"
                        style={{
                          ...styles.card,
                          ...(isExpanded ? { borderColor: '#a78bfa', boxShadow: '0 8px 28px rgba(102, 126, 234, 0.2)' } : {}),
                        }}
                        onClick={() => setExpandedRider(isExpanded ? null : r.username)}
                      >
                        <div style={styles.cardRow}>
                          <div style={styles.cardInfo}>
                            <h3 style={styles.cardTitle}>{r.name}</h3>
                            <p style={styles.cardText}><strong>Username:</strong> {r.username}</p>
                            <p style={styles.cardText}><strong>Phone:</strong> {r.phone || '—'}</p>
                            <p style={styles.cardText}><strong>Driver License:</strong> {r.pharmacy_license || '—'}</p>
                            {isExpanded && (
                              <div style={styles.cardDetails}>
                                <p style={{ ...styles.cardText, fontSize: '0.85rem', color: '#94a3b8', marginTop: 8 }}>
                                  Registered: {r.created_at ? new Date(r.created_at).toLocaleDateString() : '—'}
                                </p>
                              </div>
                            )}
                          </div>
                          <span style={styles.viewDetailsBtn}>
                            {isExpanded ? <FontAwesomeIcon icon={faChevronUp} /> : <FontAwesomeIcon icon={faChevronDown} />}
                            {isExpanded ? 'Collapse' : 'View details'}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
