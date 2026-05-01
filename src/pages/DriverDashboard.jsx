import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faRightFromBracket,
  faBox,
  faLocationDot,
  faPhone,
  faClock,
  faCheck,
  faTruck,
  faCircleCheck,
  faLocationArrow,
} from '@fortawesome/free-solid-svg-icons'

const DriverDashboard = () => {
  const { user, logout } = useAuth()
  const { orders, pendingOrders, acceptOrderByRider, updateOrderStatus } = useApp()

  const availableOrders = pendingOrders
  const myOrders = orders.filter(order => String(order.driverId) === String(user?.id))

  const handleAcceptOrder = (orderId) => {
    if (window.confirm('Accept this order?')) {
      acceptOrderByRider(orderId, user?.id, user?.name)
    }
  }

  const handleOnTheWay = (orderId) => {
    if (window.confirm('Start delivery? You are now on your way to the customer.')) {
      updateOrderStatus(orderId, 'on_the_way', user?.id, user?.name)
    }
  }

  const handleDeliverOrder = (orderId) => {
    if (window.confirm('Mark this order as delivered?')) {
      updateOrderStatus(orderId, 'delivered', user?.id, user?.name)
    }
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: '#0f172a',
    },
    header: {
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #a855f7 100%)',
      color: 'white',
      padding: '24px 32px',
      boxShadow: '0 4px 20px rgba(79, 70, 229, 0.25)',
    },
    headerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    headerTitle: { fontSize: '1.6rem', fontWeight: '700', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: 12 },
    userInfo: { display: 'flex', alignItems: 'center', gap: '20px' },
    logoutBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 18px',
      background: 'rgba(255, 255, 255, 0.15)',
      color: 'white',
      borderRadius: '10px',
      fontSize: '0.95rem',
      fontWeight: '500',
      border: '1px solid rgba(255,255,255,0.3)',
      cursor: 'pointer',
    },
    content: { maxWidth: '1200px', margin: '0 auto', padding: '30px 24px' },
    stats: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' },
    statCard: {
      background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
      borderRadius: '16px',
      padding: '28px',
      boxShadow: '0 4px 24px rgba(79, 70, 229, 0.08)',
      textAlign: 'center',
      border: '1px solid #e2e8f0',
      transition: 'all 0.25s ease',
    },
    statNumber: { fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' },
    statLabel: { color: '#64748b', fontSize: '1rem', fontWeight: 500 },
    section: {
      background: 'white',
      borderRadius: '20px',
      padding: '32px',
      marginBottom: '32px',
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e2e8f0',
      color: '#0f172a',
    },
    sectionTitle: { marginBottom: '24px', color: '#1e293b', fontSize: '1.4rem', fontWeight: '700' },
    ordersGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px' },
    orderCard: {
      border: '2px solid #e2e8f0',
      borderRadius: '16px',
      padding: '24px',
      transition: 'all 0.25s ease',
      background: 'linear-gradient(180deg, #ffffff 0%, #fafbff 100%)',
      color: '#1e293b',
    },
    orderHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', paddingBottom: '18px', borderBottom: '2px solid #e2e8f0' },
    orderId: { display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '700', color: '#1e293b', fontSize: '1.1rem' },
    deliveryBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      padding: '8px 14px',
      borderRadius: '10px',
      fontSize: '0.85rem',
      fontWeight: '600',
    },
    expressBadge: { background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', color: '#b45309', border: '1px solid #fcd34d' },
    standardBadge: { background: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)', color: '#4f46e5', border: '1px solid #c7d2fe' },
    orderInfo: { marginBottom: '18px' },
    infoRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#334155', fontSize: '1rem', fontWeight: 500 },
    orderItems: { marginBottom: '18px', padding: '18px', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)', borderRadius: '12px', border: '1px solid #e2e8f0' },
    itemRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '1rem', color: '#475569', fontWeight: 500 },
    orderTotal: {
      marginTop: '18px',
      paddingTop: '18px',
      borderTop: '2px solid #e2e8f0',
      fontSize: '1.35rem',
      fontWeight: '700',
      color: '#1e293b',
    },
    acceptBtn: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      color: 'white',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '600',
      marginTop: '18px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      boxShadow: '0 4px 16px rgba(79, 70, 229, 0.35)',
      transition: 'all 0.25s ease',
    },
    emptyState: { textAlign: 'center', padding: '56px 24px', color: '#64748b', fontSize: '1.1rem', background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)', borderRadius: '14px', border: '1px dashed #cbd5e1' },
    acceptedBadge: { padding: '8px 14px', background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', color: '#047857', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid #6ee7b7' },
    onTheWayBadge: { padding: '8px 14px', background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', color: '#b45309', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid #fcd34d' },
    deliveredBadge: { padding: '8px 14px', background: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)', color: '#4338ca', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid #a5b4fc' },
    onTheWayBtn: {
      width: '100%',
      padding: '12px',
      background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      color: 'white',
      borderRadius: '12px',
      fontSize: '0.95rem',
      fontWeight: '600',
      marginTop: '14px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)',
      transition: 'all 0.25s ease',
    },
    deliverBtn: {
      width: '100%',
      padding: '12px',
      background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
      color: 'white',
      borderRadius: '12px',
      fontSize: '0.95rem',
      fontWeight: '600',
      marginTop: '14px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)',
      transition: 'all 0.25s ease',
    },
  }

  return (
    <div style={styles.container}>
      <style>{`
        button:hover { transform: translateY(-2px); }
        .driver-order-card:hover { border-color: #a5b4fc; box-shadow: 0 8px 24px rgba(79, 70, 229, 0.15); }
        .driver-stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(79, 70, 229, 0.12); }
      `}</style>

      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.headerTitle}><FontAwesomeIcon icon={faTruck} style={{ fontSize: '1.5rem' }} /> Driver Dashboard</h1>
          <div style={styles.userInfo}>
            <span>Welcome, {user?.name}</span>
            <button onClick={() => { logout(); window.location.href = '/login' }} style={styles.logoutBtn}>
              <FontAwesomeIcon icon={faRightFromBracket} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div style={styles.content}>
        <div style={styles.stats}>
          <div className="driver-stat-card" style={styles.statCard}>
            <div style={styles.statNumber}>{availableOrders.length}</div>
            <div style={styles.statLabel}>Pending Orders</div>
          </div>
          <div className="driver-stat-card" style={styles.statCard}>
            <div style={styles.statNumber}>{myOrders.length}</div>
            <div style={styles.statLabel}>My Orders</div>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Available Orders</h2>
          {availableOrders.length === 0 ? (
            <p style={styles.emptyState}>No pending orders available</p>
          ) : (
            <div style={styles.ordersGrid}>
              {availableOrders.map((order) => (
                <div key={order.id} className="driver-order-card" style={styles.orderCard}>
                  <div style={styles.orderHeader}>
                    <div style={styles.orderId}>
                      <FontAwesomeIcon icon={faBox} style={{ fontSize: '1.25rem', color: '#4f46e5' }} />
                      Order #{order.id}
                    </div>
                    <div style={{ ...styles.deliveryBadge, ...(order.deliveryOption === '10min' ? styles.expressBadge : styles.standardBadge) }}>
                      <FontAwesomeIcon icon={faClock} style={{ fontSize: '0.95rem' }} />
                      {order.deliveryOption === '10min' ? '10 min' : '30 min'}
                    </div>
                  </div>
                  <div style={styles.orderInfo}>
                    <div style={styles.infoRow}>
                      <strong style={{ color: '#1e293b', minWidth: 90 }}>Customer:</strong>
                      <span style={{ color: '#334155', fontWeight: 600 }}>{order.customerName}</span>
                    </div>
                    <div style={styles.infoRow}>
                      <FontAwesomeIcon icon={faPhone} style={{ color: '#64748b' }} />
                      <span style={{ color: '#475569' }}>{order.phone}</span>
                    </div>
                    <div style={styles.infoRow}>
                      <FontAwesomeIcon icon={faLocationDot} style={{ color: '#64748b' }} />
                      <span style={{ color: '#475569' }}>{order.address}</span>
                    </div>
                  </div>
                  <div style={styles.orderItems}>
                    <strong style={{ display: 'block', marginBottom: '12px', color: '#1e293b', fontSize: '0.95rem' }}>Order Items</strong>
                    {(order.items || []).map((item, idx) => (
                      <div key={idx} style={styles.itemRow}>
                        <span>{item.icon} {item.name} × {item.quantity}</span>
                        <span style={{ color: '#4f46e5', fontWeight: 600 }}>Rs. {item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  {(order.donation || 0) > 0 && (
                    <div style={{ ...styles.itemRow, color: '#059669', fontWeight: '600' }}>
                      <span>Donation:</span>
                      <span>Rs. {order.donation.toFixed(2)}</span>
                    </div>
                  )}
                  <div style={styles.orderTotal}>
                    Total: Rs. {order.total?.toFixed(2) ?? '0.00'}
                  </div>
                  <button style={styles.acceptBtn} onClick={() => handleAcceptOrder(order.id)}>
                    <FontAwesomeIcon icon={faCheck} style={{ fontSize: '1.1rem' }} /> Accept Order
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {myOrders.length > 0 && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>My Accepted Orders</h2>
            <div style={styles.ordersGrid}>
              {myOrders.map((order) => (
                <div key={order.id} className="driver-order-card" style={styles.orderCard}>
                  <div style={styles.orderHeader}>
                    <div style={styles.orderId}>
                      <FontAwesomeIcon icon={faBox} style={{ fontSize: '1.25rem', color: '#4f46e5' }} />
                      Order #{order.id}
                    </div>
                    <span style={
                      order.status === 'delivered' ? styles.deliveredBadge :
                      order.status === 'on_the_way' ? styles.onTheWayBadge : styles.acceptedBadge
                    }>
                      {order.status === 'delivered' ? 'Delivered' : order.status === 'on_the_way' ? 'On way' : 'Accepted'}
                    </span>
                  </div>
                  <div style={styles.orderInfo}>
                    <div style={styles.infoRow}>
                      <strong style={{ color: '#1e293b', minWidth: 90 }}>Customer:</strong>
                      <span style={{ color: '#334155', fontWeight: 600 }}>{order.customerName}</span>
                    </div>
                    <div style={styles.infoRow}>
                      <FontAwesomeIcon icon={faPhone} style={{ color: '#64748b' }} />
                      <span style={{ color: '#475569' }}>{order.phone}</span>
                    </div>
                    <div style={styles.infoRow}>
                      <FontAwesomeIcon icon={faLocationDot} style={{ color: '#64748b' }} />
                      <span style={{ color: '#475569' }}>{order.address}</span>
                    </div>
                  </div>
                  <div style={styles.orderTotal}>
                    Total: Rs. {order.total?.toFixed(2) ?? '0.00'}
                  </div>
                  {order.status === 'accepted' && (
                    <button style={styles.onTheWayBtn} onClick={() => handleOnTheWay(order.id)}>
                      <FontAwesomeIcon icon={faLocationArrow} style={{ fontSize: '1.1rem' }} /> On way to deliver
                    </button>
                  )}
                  {order.status === 'on_the_way' && (
                    <button style={styles.deliverBtn} onClick={() => handleDeliverOrder(order.id)}>
                      <FontAwesomeIcon icon={faCircleCheck} style={{ fontSize: '1.1rem' }} /> Order Delivered
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DriverDashboard
