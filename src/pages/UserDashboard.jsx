import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faRightFromBracket,
  faPlus,
  faPenToSquare,
  faTrash,
  faMagnifyingGlass,
  faWandMagicSparkles,
  faPills,
  faArrowsRotate,
} from '@fortawesome/free-solid-svg-icons'

const UserDashboard = () => {
  const { user, logout } = useAuth()
  const { medicines, addMedicine, updateMedicine, deleteMedicine, fetchPharmacyAnalytics } = useApp()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [formData, setFormData] = useState({ name: '', formula: '', price: '', icon: '💊', current_stock: '' })
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const [analyticsLoading, setAnalyticsLoading] = useState(false)
  const [analytics, setAnalytics] = useState({
    totalOrders: 0,
    totalUnits: 0,
    totalRevenue: 0,
    topMedicines: [],
  })

  const userMedicines = medicines.filter(m => m.uploadedBy === user?.username)

  // Filter medicines based on search query
  const filteredMedicines = userMedicines.filter(medicine => {
    const query = searchQuery.toLowerCase()
    return (
      medicine.name.toLowerCase().includes(query) ||
      medicine.formula.toLowerCase().includes(query)
    )
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')
    try {
      const stock = Math.max(0, parseInt(formData.current_stock, 10) || 0)
      if (editingId) {
        const res = await updateMedicine(editingId, { ...formData, current_stock: stock })
        if (res?.error) {
          setErrorMessage(res.error.message || 'Failed to update medicine.')
          return
        }
        setSuccessMessage('Medicine updated successfully!')
        setEditingId(null)
      } else {
        const res = await addMedicine({
          ...formData,
          price: formData.price,
          current_stock: stock,
          pharmacy_name: user?.pharmacyName || user?.name || '',
          uploadedBy: user?.username,
        })
        if (res?.error) {
          setErrorMessage(res.error.message || 'Failed to add medicine. Check if medicines table has required columns (pharmacy_name, current_stock, uploaded_by_username) and RLS is disabled.')
          return
        }
        setSuccessMessage('Medicine added successfully!')
      }
      setFormData({ name: '', formula: '', price: '', icon: '💊', current_stock: '' })
      setShowAddForm(false)
      setTimeout(() => setSuccessMessage(''), 4000)
    } catch (err) {
      setErrorMessage(err?.message || 'Something went wrong.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (medicine) => {
    setEditingId(medicine.id)
    setFormData({
      name: medicine.name,
      formula: medicine.formula,
      price: medicine.price,
      icon: medicine.icon || '💊',
      current_stock: medicine.current_stock ?? '',
    })
    setShowAddForm(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      await deleteMedicine(id)
    }
  }

  const loadAnalytics = useCallback(() => {
    const pharmacyUsername = user?.username
    const pharmacyName = user?.pharmacyName || user?.name || ''
    if (!pharmacyUsername && !pharmacyName) return
    setAnalyticsLoading(true)
    fetchPharmacyAnalytics(pharmacyUsername, pharmacyName).then((res) => {
      setAnalytics(
        res || {
          totalOrders: 0,
          totalUnits: 0,
          totalRevenue: 0,
          topMedicines: [],
        },
      )
    }).finally(() => setAnalyticsLoading(false))
  }, [user?.username, user?.pharmacyName, user?.name, fetchPharmacyAnalytics])

  useEffect(() => {
    loadAnalytics()
  }, [loadAnalytics])

  useEffect(() => {
    const handleFocus = () => loadAnalytics()
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [loadAnalytics])

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    header: {
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #a855f7 100%)',
      color: 'white',
      padding: '24px 32px',
      boxShadow: '0 4px 20px rgba(79, 70, 229, 0.25)',
    },
    headerContent: {
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
    },
    headerTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      letterSpacing: '-0.5px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    welcomeBadge: {
      padding: '8px 16px',
      background: 'rgba(255,255,255,0.15)',
      borderRadius: '10px',
      fontSize: '0.95rem',
      border: '1px solid rgba(255,255,255,0.25)',
    },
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
    addBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px 22px',
      background: 'white',
      color: '#4f46e5',
      borderRadius: '12px',
      fontSize: '0.95rem',
      fontWeight: '700',
      boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
      border: 'none',
      cursor: 'pointer',
    },
    content: {
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '32px 24px',
    },
    searchSection: {
      marginBottom: '28px',
    },
    searchContainer: {
      position: 'relative',
      maxWidth: '560px',
    },
    searchInput: {
      width: '100%',
      padding: '16px 20px 16px 48px',
      border: '1px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '1rem',
      background: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      transition: 'all 0.2s ease',
      outline: 'none',
    },
    searchIcon: {
      position: 'absolute',
      left: '18px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#94a3b8',
      pointerEvents: 'none',
    },
    formCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '28px',
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
      border: '1px solid rgba(0,0,0,0.04)',
    },
    formTitle: {
      marginBottom: '25px',
      color: '#1a1a1a',
      fontSize: '1.6rem',
      fontWeight: '700',
      letterSpacing: '-0.5px',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    label: {
      fontWeight: '600',
      color: '#1a1a1a',
      fontSize: '1rem',
      letterSpacing: '-0.2px',
    },
    input: {
      padding: '14px 18px',
      border: '2px solid #e0e0e0',
      borderRadius: '12px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      background: '#f8f9fa',
    },
    submitBtn: {
      padding: '14px 28px',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      color: 'white',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '700',
      alignSelf: 'flex-start',
      border: 'none',
      cursor: 'pointer',
      boxShadow: '0 4px 14px rgba(79, 70, 229, 0.35)',
    },
    sectionTitle: {
      marginBottom: '20px',
      color: '#1e293b',
      fontSize: '1.4rem',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    medicinesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '25px',
    },
    analyticsSection: {
      marginBottom: '28px',
    },
    analyticsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '18px',
      marginBottom: '18px',
    },
    analyticsCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '22px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
    },
    analyticsNumber: {
      fontSize: '2.1rem',
      fontWeight: '900',
      color: '#4f46e5',
      letterSpacing: '-0.04em',
      marginBottom: '6px',
    },
    analyticsLabel: {
      color: '#64748b',
      fontWeight: 600,
      fontSize: '0.95rem',
    },
    topMedicinesCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '18px 22px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
    },
    topMedicinesTitle: {
      fontSize: '1.15rem',
      fontWeight: '800',
      color: '#1e293b',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    topMedicineRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 0',
      borderBottom: '1px solid #eef2f7',
      gap: 12,
    },
    topMedicineName: {
      color: '#0f172a',
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
    },
    topMedicineMeta: {
      color: '#475569',
      fontWeight: 600,
      fontSize: '0.95rem',
    },
    mutedText: { color: '#94a3b8', fontWeight: 600 },
    medicineCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e2e8f0',
      transition: 'all 0.25s ease',
      position: 'relative',
      overflow: 'hidden',
    },
    medicineHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '20px',
    },
    medicineIcon: {
      fontSize: '2.5rem',
      animation: 'bounce 2s infinite',
      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
    },
    medicineName: {
      fontSize: '1.4rem',
      fontWeight: '700',
      color: '#1a1a1a',
      letterSpacing: '-0.3px',
    },
    medicineInfo: {
      marginBottom: '20px',
    },
    medicineText: {
      margin: '10px 0',
      color: '#666',
      fontSize: '1rem',
    },
    medicineFormula: {
      fontFamily: 'monospace',
      background: '#f8f9fa',
      padding: '8px 12px',
      borderRadius: '8px',
      display: 'inline-block',
      fontSize: '0.95rem',
    },
    medicinePrice: {
      fontSize: '1.5rem',
      fontWeight: '800',
      color: '#4f46e5',
      marginBottom: '12px',
    },
    statusBadge: {
      display: 'inline-block',
      padding: '8px 16px',
      borderRadius: '10px',
      fontSize: '0.9rem',
      fontWeight: '600',
      marginBottom: '20px',
      letterSpacing: '0.3px',
    },
    statusPending: {
      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
      color: '#d97706',
      boxShadow: '0 2px 8px rgba(217, 119, 6, 0.2)',
    },
    statusApproved: {
      background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
      color: '#059669',
      boxShadow: '0 2px 8px rgba(5, 150, 105, 0.2)',
    },
    cardActions: {
      display: 'flex',
      gap: '12px',
    },
    actionBtn: {
      padding: '10px 20px',
      borderRadius: '10px',
      fontSize: '0.95rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      letterSpacing: '0.2px',
    },
    editBtn: {
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      color: 'white',
      boxShadow: '0 2px 8px rgba(79, 70, 229, 0.3)',
      border: 'none',
      cursor: 'pointer',
    },
    deleteBtn: {
      background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
      color: 'white',
      boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
      border: 'none',
      cursor: 'pointer',
    },
    emptyState: {
      textAlign: 'center',
      padding: '64px 32px',
      color: '#64748b',
      fontSize: '1.05rem',
      background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
      borderRadius: '16px',
      border: '1px dashed #cbd5e1',
    },
    noResults: {
      textAlign: 'center',
      padding: '48px 24px',
      color: '#64748b',
      fontSize: '1rem',
      background: '#f8fafc',
      borderRadius: '14px',
    },
  }

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        button:hover {
          transform: translateY(-3px);
        }
        button:active {
          transform: translateY(-1px);
        }
        .pharmacy-med-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(79, 70, 229, 0.15) !important;
          border-color: #a5b4fc !important;
        }
        input:focus {
          border-color: #4f46e5 !important;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15) !important;
        }
        .action-btn:hover {
          transform: scale(1.05);
        }
      `}</style>

      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.headerTitle}>
             Pharmacy Dashboard
          </h1>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <button
              style={styles.addBtn}
              onClick={() => {
                setShowAddForm(!showAddForm)
                setEditingId(null)
                setFormData({ name: '', formula: '', price: '', icon: '💊', current_stock: '' })
              }}
            >
              <FontAwesomeIcon icon={faPlus} /> {showAddForm ? 'Cancel' : 'Add Medicine'}
            </button>
            <div style={styles.userInfo}>
              <span style={styles.welcomeBadge}>
                {user?.pharmacyName ? (
                  <>Welcome, {user.pharmacyName}{user?.location ? ` · ${user.location}` : ''}</>
                ) : (
                  <>Welcome, {user?.name}{user?.location ? ` · ${user.location}` : ''}</>
                )}
              </span>
              <button
                onClick={() => { logout(); window.location.href = '/' }}
                style={styles.logoutBtn}
              >
                <FontAwesomeIcon icon={faRightFromBracket} /> Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div style={styles.content}>
        {successMessage && (
          <div style={{
            position: 'fixed',
            top: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            padding: '18px 28px',
            background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
            color: 'white',
            borderRadius: 14,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)',
            fontSize: '1.05rem',
            animation: 'slideDown 0.35s ease-out',
          }}>
            ✓ {successMessage}
          </div>
        )}
        {errorMessage && (
          <div style={{
            position: 'fixed',
            top: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            padding: '18px 28px',
            background: 'linear-gradient(135deg, #b91c1c 0%, #dc2626 100%)',
            color: 'white',
            borderRadius: 14,
            fontWeight: 600,
            boxShadow: '0 10px 40px rgba(220, 38, 38, 0.4)',
            fontSize: '1rem',
          }}>
            ✗ {errorMessage}
          </div>
        )}
        {showAddForm && (
          <div style={styles.formCard}>
            <h2 style={styles.formTitle}>{editingId ? 'Edit Medicine' : 'Add New Medicine'}</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Medicine Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Formula</label>
                  <input
                    type="text"
                    value={formData.formula}
                    onChange={(e) => setFormData({ ...formData, formula: e.target.value })}
                    required
                    style={styles.input}
                  />
                </div>
              </div>
              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Price (Rs.)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    min="0"
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Current stock</label>
                  <input
                    type="number"
                    value={formData.current_stock}
                    onChange={(e) => setFormData({ ...formData, current_stock: e.target.value })}
                    min="0"
                    placeholder="0"
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Icon (Emoji)</label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="💊"
                    style={styles.input}
                  />
                </div>
              </div>
              <button type="submit" style={styles.submitBtn} disabled={submitting}>
                {submitting ? 'Saving...' : (editingId ? 'Update Medicine' : 'Add Medicine')}
              </button>
            </form>
          </div>
        )}

        <div style={styles.searchSection}>
          <div style={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search your medicines by name or formula..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
            <FontAwesomeIcon icon={faMagnifyingGlass} style={{ ...styles.searchIcon, fontSize: '1.15rem' }} />
          </div>
        </div>

        <div style={styles.analyticsSection}>
          <div style={styles.analyticsGrid}>
            <div style={styles.analyticsCard}>
              <div style={styles.analyticsNumber}>{analyticsLoading ? '...' : analytics.totalOrders}</div>
              <div style={styles.analyticsLabel}>Delivered Orders</div>
            </div>
            <div style={styles.analyticsCard}>
              <div style={styles.analyticsNumber}>{analyticsLoading ? '...' : analytics.totalUnits}</div>
              <div style={styles.analyticsLabel}>Units Sold</div>
            </div>
            <div style={styles.analyticsCard}>
              <div style={styles.analyticsNumber}>
                {analyticsLoading ? '...' : `Rs. ${Number(analytics.totalRevenue || 0).toFixed(2)}`}
              </div>
              <div style={styles.analyticsLabel}>Total Revenue</div>
            </div>
          </div>

          <div style={styles.topMedicinesCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={styles.topMedicinesTitle}>
                <FontAwesomeIcon icon={faWandMagicSparkles} style={{ color: '#4f46e5' }} /> Top Selling Medicines
              </div>
              <button
                type="button"
                onClick={loadAnalytics}
                disabled={analyticsLoading}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: 10,
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#4f46e5',
                  cursor: analyticsLoading ? 'not-allowed' : 'pointer',
                }}
              >
                <FontAwesomeIcon icon={faArrowsRotate} style={{ fontSize: '0.95rem', opacity: analyticsLoading ? 0.6 : 1 }} /> Refresh
              </button>
            </div>
            {analyticsLoading ? (
              <div style={styles.mutedText}>Loading analytics...</div>
            ) : analytics.topMedicines.length === 0 ? (
              <div style={styles.mutedText}>No delivered sales yet.</div>
            ) : (
              analytics.topMedicines.map((m) => (
                <div key={m.medicine_id ?? m.medicine_name} style={styles.topMedicineRow}>
                  <div style={styles.topMedicineName}>
                    <span style={{ fontSize: '1.5rem' }}>{m.icon || '💊'}</span>
                    {m.medicine_name}
                  </div>
                  <div style={styles.topMedicineMeta}>
                    {m.units} units
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <h2 style={styles.sectionTitle}>
          <FontAwesomeIcon icon={faPills} style={{ fontSize: '1.35rem', color: '#4f46e5' }} /> My Medicines
        </h2>
        {filteredMedicines.length === 0 ? (
          <div style={searchQuery ? styles.noResults : styles.emptyState}>
            {searchQuery ? (
              <>No medicines found for "{searchQuery}"</>
            ) : (
              <>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>💊</div>
                <div style={{ fontWeight: 600, color: '#475569', marginBottom: 8 }}>No medicines yet</div>
                <div style={{ fontSize: '0.95rem' }}>Click "Add Medicine" above to add your first medicine.</div>
              </>
            )}
          </div>
        ) : (
          <div style={styles.medicinesGrid}>
            {filteredMedicines.map((medicine, index) => (
              <div
                key={medicine.id}
                className="medicine-card"
                style={{
                  ...styles.medicineCard,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div style={styles.medicineHeader}>
                  <span style={styles.medicineIcon}>{medicine.icon || '💊'}</span>
                  <h3 style={styles.medicineName}>{medicine.name}</h3>
                </div>
                <div style={styles.medicineInfo}>
                  <p style={styles.medicineText}>
                    <strong>Formula:</strong>{' '}
                    <span style={styles.medicineFormula}>{medicine.formula}</span>
                  </p>
                  <p style={styles.medicinePrice}>Rs. {medicine.price}</p>
                  <p style={styles.medicineText}><strong>Stock:</strong> {medicine.current_stock ?? 0}</p>
                  {medicine.pharmacy_name && (
                    <p style={styles.medicineText}><strong>Pharmacy:</strong> {medicine.pharmacy_name}</p>
                  )}
                </div>
                <div style={styles.cardActions}>
                  <button
                    className="action-btn"
                    style={{ ...styles.actionBtn, ...styles.editBtn }}
                    onClick={() => handleEdit(medicine)}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} style={{ fontSize: '0.9rem' }} /> Edit
                  </button>
                  <button
                    className="action-btn"
                    style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                    onClick={() => handleDelete(medicine.id)}
                  >
                    <FontAwesomeIcon icon={faTrash} style={{ fontSize: '0.9rem' }} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default UserDashboard
