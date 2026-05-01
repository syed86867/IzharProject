import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faPills,
  faShieldHalved,
  faTruck,
  faHeart,
  faMagnifyingGlass,
  faBolt,
  faBox,
  faLocationDot,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'

const Landing = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { medicines, trackOrderById } = useApp()
  const [showTrackModal, setShowTrackModal] = useState(false)
  const [trackOrderId, setTrackOrderId] = useState('')
  const [trackResult, setTrackResult] = useState(null)
  const [trackLoading, setTrackLoading] = useState(false)
  const [trackError, setTrackError] = useState('')

  const getDashboardPath = () => {
    if (user?.role === 'admin') return '/admin'
    if (user?.role === 'driver') return '/driver'
    if (user?.role === 'user') return '/user-dashboard'
    return '/medicines'
  }
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/medicines', { state: { search: searchQuery } })
  }

  const handleTrackOrder = async (e) => {
    e.preventDefault()
    if (!trackOrderId.trim()) {
      setTrackError('Please enter order ID')
      return
    }
    setTrackLoading(true)
    setTrackError('')
    setTrackResult(null)
    const order = await trackOrderById(trackOrderId.trim())
    setTrackLoading(false)
    if (order) setTrackResult(order)
    else setTrackError('Order not found. Check your order ID.')
  }

  const getStatusLabel = (status) => {
    const map = { pending: 'Pending', accepted: 'Accepted', on_the_way: 'On the way', delivered: 'Delivered' }
    return map[status] || status
  }

  const getStatusColor = (status) => {
    const map = {
      pending: { bg: '#fef3c7', color: '#b45309' },
      accepted: { bg: '#d1fae5', color: '#047857' },
      on_the_way: { bg: '#fef3c7', color: '#d97706' },
      delivered: { bg: '#e0e7ff', color: '#4338ca' },
    }
    return map[status] || { bg: '#f1f5f9', color: '#64748b' }
  }

  const featuredMedicines = medicines.slice(0, 6)

  return (
    <div className="landing-page">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .landing-page {
          min-height: 100vh;
          background: linear-gradient(-45deg, #0f0c29, #302b63, #24243e, #0f0c29);
          background-size: 400% 400%;
          animation: gradient-shift 15s ease infinite;
          position: relative;
          overflow: hidden;
        }
        .landing-page::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 80% 50% at 50% -20%, rgba(120, 80, 255, 0.3), transparent);
          pointer-events: none;
        }
        .landing-bg-circles {
          pointer-events: none;
        }
        .landing-bg-circles span {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          animation: pulse-glow 4s ease-in-out infinite;
        }
        .landing-nav button:hover, .landing-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(139, 92, 246, 0.4);
        }
        .landing-feature-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.4);
        }
        .landing-med-card:hover {
          transform: translateY(-6px) rotate(-1deg);
        }
      `}</style>
      
      {/* Background orbs - pointer-events: none so buttons stay clickable */}
      <div className="landing-bg-circles" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <span style={{ width: 400, height: 400, background: '#7c3aed', left: '-10%', top: '10%', opacity: 0.2, animationDelay: '0s' }} />
        <span style={{ width: 300, height: 300, background: '#ec4899', right: '-5%', top: '40%', opacity: 0.15, animationDelay: '1s' }} />
        <span style={{ width: 250, height: 250, background: '#3b82f6', left: '30%', bottom: '-5%', opacity: 0.2, animationDelay: '2s' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', padding: '24px 20px' }}>
        {/* Header */}
        <motion.header
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48 }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '2rem' }}>💊</span>
            <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', letterSpacing: '-1px' }}>MEDRUSH</span>
          </div>
          <div className="landing-nav" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button
              onClick={() => { setShowTrackModal(true); setTrackOrderId(''); setTrackResult(null); setTrackError(''); }}
              style={{
                padding: '10px 20px',
                borderRadius: 12,
                border: '2px solid rgba(255,255,255,0.3)',
                background: 'transparent',
                color: 'white',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <FontAwesomeIcon icon={faLocationDot} /> Track Order
            </button>
            {user ? (
              <>
                <Link
                  to={getDashboardPath()}
                  style={{
                    padding: '10px 24px',
                    borderRadius: 12,
                    background: 'white',
                    color: '#7c3aed',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                  }}
                >
                  Dashboard
                </Link>
            <button
                  onClick={() => { logout(); window.location.href = '/' }}
                  style={{
                    padding: '10px 24px',
                    borderRadius: 12,
                    border: '2px solid rgba(255,255,255,0.3)',
                    background: 'transparent',
                    color: 'white',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  style={{
                    padding: '10px 24px',
                    borderRadius: 12,
                    border: '2px solid rgba(255,255,255,0.3)',
                    background: 'transparent',
                    color: 'white',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    textDecoration: 'none',
                  }}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="landing-cta"
                  style={{
                    padding: '10px 24px',
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                    border: 'none',
                    color: 'white',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    boxShadow: '0 4px 14px rgba(139, 92, 246, 0.4)',
                    textDecoration: 'none',
                  }}
            >
              Sign Up
                </Link>
              </>
            )}
          </div>
        </motion.header>

        {/* Track Order Modal */}
        {showTrackModal && (
          <div
            onClick={() => setShowTrackModal(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999,
              padding: 20,
            }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: 'linear-gradient(145deg, #1e1b4b 0%, #312e81 100%)',
                borderRadius: 20,
                padding: 32,
                maxWidth: 440,
                width: '100%',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'white' }}>Track My Order</h3>
                <button onClick={() => setShowTrackModal(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', padding: 4 }}>
                  <FontAwesomeIcon icon={faXmark} style={{ fontSize: '1.35rem' }} />
                </button>
              </div>
              <form onSubmit={handleTrackOrder}>
                <input
                  type="text"
                  placeholder="Enter Order ID (e.g. 1774264832947)"
                  value={trackOrderId}
                  onChange={(e) => { setTrackOrderId(e.target.value); setTrackError(''); setTrackResult(null); }}
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: 12,
                    border: '2px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'white',
                    fontSize: '1rem',
                    marginBottom: 16,
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  disabled={trackLoading}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                    border: 'none',
                    color: 'white',
                    fontWeight: 600,
                    cursor: trackLoading ? 'wait' : 'pointer',
                    transition: 'all 0.3s',
                  }}
                >
                  {trackLoading ? 'Searching...' : 'Track Order'}
                </button>
              </form>
              {trackError && <p style={{ color: '#f87171', marginTop: 16, fontSize: '0.95rem' }}>{trackError}</p>}
              {trackResult && (
                <div style={{ marginTop: 24, padding: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>Order #{trackResult.id}</span>
                    <span
                      style={{
                        padding: '6px 14px',
                        borderRadius: 10,
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        backgroundColor: getStatusColor(trackResult.status).bg,
                        color: getStatusColor(trackResult.status).color,
                      }}
                    >
                      {getStatusLabel(trackResult.status)}
                    </span>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: '4px 0' }}>
                    <strong>Customer:</strong> {trackResult.customerName}
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: '4px 0' }}>
                    <strong>Total:</strong> Rs. {Number(trackResult.total || 0).toFixed(2)}
                  </p>
                  {trackResult.driverName && (
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: '4px 0' }}>
                      <strong>Rider:</strong> {trackResult.driverName}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}

        {/* Hero */}
        <motion.section
          style={{ textAlign: 'center', marginBottom: 80 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, color: 'white', marginBottom: 16, lineHeight: 1.1, letterSpacing: '-2px' }}>
            Medicines delivered in <span style={{ background: 'linear-gradient(90deg, #a78bfa, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>minutes</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.85)', marginBottom: 32, maxWidth: 560, margin: '0 auto 32px' }}>
            Search from verified pharmacies. Express delivery in 10 min or standard in 30 min.
          </p>

          {/* Search bar */}
          <motion.form
            onSubmit={handleSearch}
            style={{
              display: 'flex',
              maxWidth: 480,
              margin: '0 auto 40px',
              background: 'rgba(255,255,255,0.95)',
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            }}
            whileHover={{ scale: 1.02 }}
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} style={{ marginLeft: 18, color: '#8b5cf6', flexShrink: 0, alignSelf: 'center', fontSize: '1.1rem' }} />
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                padding: '16px 18px',
                border: 'none',
                outline: 'none',
                fontSize: '1rem',
                background: 'transparent',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '14px 24px',
                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                border: 'none',
                color: 'white',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            >
              Search
            </button>
          </motion.form>

          <motion.button
            className="landing-cta"
            onClick={() => navigate('/medicines')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: '16px 36px',
              background: 'white',
              color: '#7c3aed',
              borderRadius: 14,
              fontSize: '1.1rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              transition: 'all 0.3s',
            }}
          >
            Browse All Medicines <FontAwesomeIcon icon={faArrowRight} />
          </motion.button>

          {/* Stats */}
          <motion.div
            style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 56, flexWrap: 'wrap' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {[
              { icon: faBox, value: medicines.length, label: 'Medicines' },
              { icon: faBolt, value: '10', label: 'Min Express' },
              { icon: faShieldHalved, value: '100%', label: 'Verified' },
            ].map((s, i) => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'rgba(255,255,255,0.9)' }}>
                <FontAwesomeIcon icon={s.icon} style={{ fontSize: '1.6rem', color: '#a78bfa' }} />
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{s.value}</div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.section>

        {/* Features */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, marginBottom: 64 }}>
          {[
            { icon: faPills, title: 'Wide Selection', text: 'Browse hundreds of verified medicines from trusted pharmacies', color: '#8b5cf6' },
            { icon: faTruck, title: 'Fast Delivery', text: 'Express in 10 min or standard in 30 min', color: '#06b6d4' },
            { icon: faShieldHalved, title: 'Verified & Safe', text: 'All medicines approved by admins', color: '#10b981' },
            { icon: faHeart, title: 'Give Back', text: 'Add 5% donation to help those in need', color: '#f43f5e' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="landing-feature-card"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
                borderRadius: 20,
                padding: 28,
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.4s',
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 14, background: `${item.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <FontAwesomeIcon icon={item.icon} style={{ fontSize: '1.5rem', color: item.color }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white', marginBottom: 8 }}>{item.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, fontSize: '0.95rem' }}>{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Featured medicines */}
        <motion.section
          style={{
            background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
            borderRadius: 24,
            padding: 40,
            border: '1px solid rgba(255,255,255,0.08)',
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', marginBottom: 24, textAlign: 'center' }}>
            Featured Medicines
          </h2>
          {featuredMedicines.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 20 }}>
              {featuredMedicines.map((m, i) => (
                <motion.div
                  key={m.id}
                  className="landing-med-card"
                  onClick={() => navigate(`/medicines/${m.id}`)}
                  style={{
                    background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
                    borderRadius: 16,
                    padding: 24,
                    textAlign: 'center',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    boxShadow: '0 8px 24px rgba(124, 58, 237, 0.3)',
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'center' }}>
                    {m.icon ? (
                      <span style={{ fontSize: '2.5rem', lineHeight: 1 }}>{m.icon}</span>
                    ) : (
                      <FontAwesomeIcon icon={faPills} style={{ fontSize: '2.25rem', opacity: 0.95 }} />
                    )}
                  </div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{m.name}</div>
                  <div style={{ opacity: 0.9 }}>Rs. {m.price}</div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)' }}>No medicines yet. Pharmacies can add them from their dashboard.</p>
          )}
        </motion.section>

        {/* Footer CTA */}
        <motion.div
          style={{ textAlign: 'center', marginTop: 64, paddingBottom: 48 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>Ready to get started?</p>
          <button
            onClick={() => navigate('/medicines')}
            style={{
              padding: '14px 32px',
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              border: 'none',
              borderRadius: 12,
              color: 'white',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)',
            }}
          >
            Explore Medicines →
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default Landing
