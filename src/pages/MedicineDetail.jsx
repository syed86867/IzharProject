import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { useAppStore } from '../store/useAppStore'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowLeft,
  faWandMagicSparkles,
  faHeart,
  faCartShopping,
  faPills,
  faBox,
} from '@fortawesome/free-solid-svg-icons'
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'

const MedicineDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { medicines } = useApp()
  const favoriteIds = useAppStore((s) => s.favoriteMedicineIds)
  const toggleFavorite = useAppStore((s) => s.toggleFavoriteMedicine)
  const addToCart = useAppStore((s) => s.addToCart)

  const medicineId = id && !Number.isNaN(Number(id)) ? Number(id) : id

  const medicine = useMemo(
    () => medicines.find((m) => m.id === medicineId || m.id === id),
    [medicines, medicineId, id],
  )

  const related = useMemo(() => {
    if (!medicine?.formula) return []
    return medicines.filter(
      (m) => m.id !== medicineId && m.formula && m.formula.toLowerCase() === medicine.formula.toLowerCase(),
    )
  }, [medicines, medicine, medicineId])

  const stock = medicine?.current_stock ?? 0
  const canAddToCart = stock > 0

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #f0f4ff 0%, #e8eeff 40%, #f5f3ff 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    inner: {
      width: '100%',
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '32px 24px 60px',
      position: 'relative',
      zIndex: 1,
    },
    backBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px 20px',
      borderRadius: 14,
      border: 'none',
      background: 'rgba(255,255,255,0.9)',
      color: '#4f46e5',
      fontSize: '0.95rem',
      fontWeight: 600,
      cursor: 'pointer',
      boxShadow: '0 4px 20px rgba(79, 70, 229, 0.15)',
      transition: 'all 0.25s ease',
    },
    mainCard: {
      background: 'linear-gradient(145deg, #ffffff 0%, #fafbff 50%, #f8f7ff 100%)',
      borderRadius: 28,
      padding: '48px 40px',
      boxShadow: '0 24px 60px -12px rgba(79, 70, 229, 0.18), 0 0 0 1px rgba(99, 102, 241, 0.06)',
      marginTop: 24,
      marginBottom: 48,
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
      gap: 48,
      alignItems: 'center',
    },
    iconWrap: {
      width: 100,
      height: 100,
      borderRadius: 24,
      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '3.2rem',
      boxShadow: '0 20px 50px -10px rgba(99, 102, 241, 0.5)',
    },
    name: {
      fontSize: '2.4rem',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color: '#0f172a',
      marginBottom: 8,
      lineHeight: 1.2,
    },
    tag: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '6px 14px',
      borderRadius: 12,
      fontSize: '0.7rem',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: '#6366f1',
      background: 'linear-gradient(135deg, #eef2ff 0%, #e9d5ff 100%)',
      fontWeight: 700,
    },
    formulaBlock: {
      marginTop: 24,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap',
    },
    formulaLabel: {
      fontSize: '0.8rem',
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      color: '#64748b',
    },
    formulaValue: {
      display: 'inline-block',
      padding: '10px 20px',
      borderRadius: 14,
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      color: 'white',
      fontFamily: 'monospace',
      fontSize: '1rem',
      fontWeight: 700,
      letterSpacing: '0.05em',
    },
    price: {
      marginTop: 28,
      fontSize: '2.2rem',
      fontWeight: 800,
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    meta: {
      marginTop: 10,
      fontSize: '0.9rem',
      color: '#64748b',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
    },
    metaDot: { color: '#cbd5e1', margin: '0 4px' },
    rightCol: {
      padding: 32,
      borderRadius: 24,
      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(139, 92, 246, 0.08) 100%)',
      border: '2px solid rgba(99, 102, 241, 0.2)',
    },
    ctaTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      color: '#1e293b',
      marginBottom: 8,
    },
    ctaText: {
      fontSize: '0.95rem',
      color: '#64748b',
      marginBottom: 24,
      lineHeight: 1.5,
    },
    ctaButtonsRow: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    },
    primaryBtn: {
      padding: '14px 24px',
      borderRadius: 14,
      border: 'none',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      color: 'white',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      boxShadow: '0 8px 24px rgba(79, 70, 229, 0.35)',
      transition: 'all 0.25s ease',
    },
    secondaryBtn: {
      padding: '12px 20px',
      borderRadius: 14,
      border: '2px solid #e2e8f0',
      background: 'white',
      color: '#475569',
      fontSize: '0.95rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.25s ease',
    },
    favoriteBtn: {
      padding: '10px 18px',
      borderRadius: 14,
      border: '2px solid #e2e8f0',
      background: 'white',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontSize: '0.95rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.25s ease',
    },
    sectionHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: '1.35rem',
      fontWeight: 700,
      color: '#1e293b',
    },
    sectionTag: {
      fontSize: '0.8rem',
      color: '#64748b',
      padding: '6px 12px',
      background: '#f1f5f9',
      borderRadius: 10,
    },
    relatedGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
      gap: 20,
    },
    relatedCard: {
      borderRadius: 20,
      padding: 24,
      background: 'white',
      border: '2px solid #e2e8f0',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
    },
    relatedIcon: {
      width: 56,
      height: 56,
      borderRadius: 16,
      background: 'linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.8rem',
      marginBottom: 14,
    },
    relatedName: {
      fontSize: '1.1rem',
      fontWeight: 700,
      color: '#1e293b',
      marginBottom: 6,
    },
    relatedPrice: {
      fontSize: '1rem',
      fontWeight: 700,
      color: '#4f46e5',
      marginBottom: 6,
    },
    relatedMeta: {
      fontSize: '0.8rem',
      color: '#94a3b8',
    },
    emptyState: {
      padding: 48,
      borderRadius: 24,
      border: '2px dashed #c7d2fe',
      background: 'linear-gradient(135deg, #fafbff 0%, #f8f7ff 100%)',
      color: '#64748b',
      fontSize: '1rem',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
    },
    notFound: {
      textAlign: 'center',
      color: '#334155',
      marginTop: 80,
    },
  }

  if (!medicine) {
    return (
      <div style={styles.container}>
        <div style={styles.inner}>
          <motion.button
            style={styles.backBtn}
            onClick={() => navigate(-1)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FontAwesomeIcon icon={faArrowLeft} /> Back
          </motion.button>
          <div style={styles.notFound}>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Medicine not found</h1>
            <p>It may have been removed or is not available anymore.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .md-float { animation: float 4s ease-in-out infinite; }
        .md-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(79, 70, 229, 0.4); }
        .md-related:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 50px -12px rgba(79, 70, 229, 0.2);
          border-color: #a5b4fc !important;
        }
      `}</style>

      {/* Decorative blobs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', width: 400, height: 400, background: 'rgba(99, 102, 241, 0.06)', borderRadius: '50%', left: '-10%', top: '-5%', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', width: 300, height: 300, background: 'rgba(139, 92, 246, 0.06)', borderRadius: '50%', right: '-5%', bottom: '20%', filter: 'blur(50px)' }} />
      </div>

      <motion.div
        style={styles.inner}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <motion.button
            className="md-btn"
            style={styles.backBtn}
            onClick={() => navigate(-1)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FontAwesomeIcon icon={faArrowLeft} /> Back
          </motion.button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#64748b', fontSize: '0.95rem' }}>
            <FontAwesomeIcon icon={faWandMagicSparkles} style={{ color: '#7c3aed' }} />
            <span>Medicine detail & recommendations</span>
          </div>
        </motion.div>

        <motion.section variants={itemVariants} style={styles.mainCard}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20, marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <motion.div style={styles.iconWrap} className="md-float">
                  {medicine.icon ? (
                    <span style={{ fontSize: '2.5rem', lineHeight: 1 }}>{medicine.icon}</span>
                  ) : (
                    <FontAwesomeIcon icon={faPills} style={{ fontSize: '2.5rem', color: '#6366f1' }} />
                  )}
                </motion.div>
                <div>
                  <div style={styles.name}>{medicine.name}</div>
                  <span style={styles.tag}>{stock > 0 ? 'Verified • In Stock' : 'Out of Stock'}</span>
                </div>
              </div>
              <motion.button
                type="button"
                onClick={() => toggleFavorite(medicine.id)}
                style={{
                  ...styles.favoriteBtn,
                  color: favoriteIds.includes(medicine.id) ? '#ec4899' : '#64748b',
                  borderColor: favoriteIds.includes(medicine.id) ? '#f9a8d4' : '#e2e8f0',
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FontAwesomeIcon
                  icon={favoriteIds.includes(medicine.id) ? faHeart : faHeartRegular}
                  style={{ fontSize: '1rem' }}
                />
                {favoriteIds.includes(medicine.id) ? ' Favorited' : ' Favorite'}
              </motion.button>
            </div>

            <div style={styles.formulaBlock}>
              <span style={styles.formulaLabel}>Formula</span>
              <span style={styles.formulaValue}>{medicine.formula || 'N/A'}</span>
            </div>

            <div style={styles.price}>Rs. {medicine.price}</div>
            <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: '4px 16px' }}>
              <span style={styles.meta}>
                <FontAwesomeIcon icon={faBox} style={{ fontSize: '0.85rem', verticalAlign: 'middle', marginRight: 4 }} />
                Stock: {stock} {stock <= 0 && '(out of stock)'}
              </span>
              {medicine.pharmacy_name && (
                <span style={styles.meta}>
                  <FontAwesomeIcon icon={faPills} style={{ fontSize: '0.85rem', verticalAlign: 'middle', marginRight: 4 }} />
                  {medicine.pharmacy_name}
                </span>
              )}
            </div>
          </div>

          <motion.aside variants={itemVariants} style={styles.rightCol}>
            <div style={styles.ctaTitle}>Get this medicine</div>
            <p style={styles.ctaText}>
              Add to cart for quick checkout or browse more options in the catalog.
            </p>
            <div style={styles.ctaButtonsRow}>
              <motion.button
                type="button"
                className="md-btn"
                style={{
                  ...styles.primaryBtn,
                  opacity: canAddToCart ? 1 : 0.6,
                  cursor: canAddToCart ? 'pointer' : 'not-allowed',
                }}
                onClick={() => {
                  if (canAddToCart) {
                    addToCart(medicine, 1)
                    navigate('/medicines', { state: { highlightId: medicine.id } })
                  }
                }}
                disabled={!canAddToCart}
                title={!canAddToCart ? 'Out of stock' : 'Add to cart'}
                whileHover={canAddToCart ? { scale: 1.02 } : {}}
                whileTap={canAddToCart ? { scale: 0.98 } : {}}
              >
                <FontAwesomeIcon icon={faCartShopping} />
                Add to cart
              </motion.button>
              <motion.button
                type="button"
                style={styles.secondaryBtn}
                onClick={() => navigate('/medicines', { state: { highlightId: medicine.id } })}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                View all medicines
              </motion.button>
              <motion.button
                type="button"
                style={styles.secondaryBtn}
                onClick={() => navigate('/')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                Back to home
              </motion.button>
            </div>
          </motion.aside>
        </motion.section>

        <motion.section variants={itemVariants}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Similar medicines</h2>
            <span style={styles.sectionTag}>Formula: {medicine.formula || '—'}</span>
          </div>

          {related.length === 0 ? (
            <motion.div
              variants={itemVariants}
              style={styles.emptyState}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <FontAwesomeIcon icon={faPills} style={{ fontSize: '3rem', color: '#c7d2fe' }} />
              <div>
                <strong>No matches yet</strong>
                <br />
                Other medicines with this formula will appear here when pharmacies add them.
              </div>
            </motion.div>
          ) : (
            <motion.div
              style={styles.relatedGrid}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {related.map((m) => (
                <motion.div
                  key={m.id}
                  className="md-related"
                  style={styles.relatedCard}
                  onClick={() => navigate(`/medicines/${m.id}`)}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div style={styles.relatedIcon}>
                    {m.icon ? m.icon : <FontAwesomeIcon icon={faPills} style={{ color: '#6366f1' }} />}
                  </div>
                  <div style={styles.relatedName}>{m.name}</div>
                  <div style={styles.relatedPrice}>Rs. {m.price}</div>
                  <div style={styles.relatedMeta}>
                    {m.pharmacy_name || m.uploadedBy || 'Pharmacy'} • {m.status || 'approved'}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.section>
      </motion.div>
    </div>
  )
}

export default MedicineDetail

