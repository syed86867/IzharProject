import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { useAppStore } from '../store/useAppStore'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCartShopping,
  faPlus,
  faMinus,
  faXmark,
  faArrowRight,
  faMagnifyingGlass,
  faWandMagicSparkles,
  faHeart,
  faCircleExclamation,
  faBox,
  faCircleCheck,
} from '@fortawesome/free-solid-svg-icons'
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'

const CustomerMedicines = () => {
  const { medicines, addOrder } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const favoriteIds = useAppStore((s) => s.favoriteMedicineIds)
  const toggleFavorite = useAppStore((s) => s.toggleFavoriteMedicine)
  const emergencyMode = useAppStore((s) => s.emergencyMode)
  const toggleEmergency = useAppStore((s) => s.toggleEmergencyMode)
  const cart = useAppStore((s) => s.cart)
  const addToCartFromStore = useAppStore((s) => s.addToCart)
  const removeFromCart = useAppStore((s) => s.removeFromCart)
  const updateCartQuantity = useAppStore((s) => s.updateCartQuantity)
  const clearCart = useAppStore((s) => s.clearCart)
  const [showCheckout, setShowCheckout] = useState(false)
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null)
  const [searchQuery, setSearchQuery] = useState(location.state?.search || '')
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    address: '',
    phone: '',
    deliveryOption: '30min',
    includeDonation: false
  })

  // When opening checkout in emergency mode, default to express delivery
  const openCheckout = () => {
    setShowCheckout(true)
    if (emergencyMode) {
      setOrderForm((prev) => ({ ...prev, deliveryOption: '10min' }))
    }
  }

  const filteredMedicines = medicines.filter(medicine => {
    const query = searchQuery.toLowerCase()
    return (
      medicine.name.toLowerCase().includes(query) ||
      (medicine.formula || '').toLowerCase().includes(query)
    )
  })

  const addToCart = (medicine) => {
    const stock = medicine.current_stock ?? 0
    const inCart = cart.find(item => item.id === medicine.id)
    const currentQty = inCart ? inCart.quantity : 0
    if (currentQty >= stock) {
      alert(`Only ${stock} in stock.`)
      return
    }
    addToCartFromStore(medicine, 1)
  }

  const updateQuantity = (medicineId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(medicineId)
    } else {
      const med = medicines.find((m) => m.id === medicineId)
      const maxStock = med?.current_stock ?? 0
      const qty = Math.min(quantity, maxStock)
      updateCartQuantity(medicineId, qty)
    }
  }

  const getSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getDonation = () => {
    return orderForm.includeDonation ? getSubtotal() * 0.05 : 0
  }

  const getDeliveryFee = () => {
    return orderForm.deliveryOption === '10min' ? 100 : 50
  }

  const getTotal = () => {
    return getSubtotal() + getDonation() + getDeliveryFee()
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()

    if (!orderForm.customerName || !orderForm.address || !orderForm.phone) {
      alert('Please fill in all fields')
      return
    }

    if (cart.length === 0) {
      alert('Your cart is empty')
      return
    }

    const orderId = Date.now()
    const order = {
      id: orderId,
      items: [...cart],
      customerName: orderForm.customerName,
      address: orderForm.address,
      phone: orderForm.phone,
      subtotal: getSubtotal(),
      donation: getDonation(),
      deliveryFee: getDeliveryFee(),
      total: getTotal(),
      deliveryOption: orderForm.deliveryOption,
      status: 'pending',
      createdAt: new Date().toISOString()
    }

    await addOrder(order)
    clearCart()
    setShowCheckout(false)
    setOrderForm({
      customerName: '',
      address: '',
      phone: '',
      deliveryOption: '30min',
      includeDonation: false
    })
    setLastPlacedOrder(order)
  }

  const isEmergency = emergencyMode
  const styles = {
    container: {
      minHeight: '100vh',
      background: isEmergency
        ? 'linear-gradient(135deg, #7f1d1d 0%, #c2410c 50%, #9a3412 100%)'
        : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      position: 'relative',
      overflow: 'hidden',
    },
    header: {
      background: isEmergency
        ? 'linear-gradient(135deg, #b91c1c 0%, #ea580c 100%)'
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '25px 40px',
      boxShadow: isEmergency ? '0 4px 20px rgba(185,28,28,0.4)' : '0 4px 20px rgba(0, 0, 0, 0.15)',
      position: 'relative',
      zIndex: 10,
    },
    headerContent: {
      maxWidth: '1400px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '20px',
    },
    headerTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      letterSpacing: '-0.5px',
      textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    homeBtn: {
      padding: '10px 20px',
      background: 'rgba(255, 255, 255, 0.2)',
      color: 'white',
      borderRadius: '10px',
      fontSize: '0.95rem',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.3)',
    },
    content: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '40px 20px',
      display: 'flex',
      gap: '30px',
      position: 'relative',
      zIndex: 1,
    },
    searchSection: {
      marginBottom: '30px',
      animation: 'slideDown 0.6s ease-out',
    },
    searchContainer: {
      position: 'relative',
      maxWidth: '600px',
      margin: '0 auto',
    },
    searchInput: {
      width: '100%',
      padding: '18px 50px 18px 20px',
      border: 'none',
      borderRadius: '15px',
      fontSize: '1.1rem',
      background: 'white',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      outline: 'none',
    },
    searchIcon: {
      position: 'absolute',
      right: '20px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#667eea',
      pointerEvents: 'none',
    },
    medicinesGrid: {
      flex: 1,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '25px',
    },
    medicineCard: {
      background: 'white',
      borderRadius: '20px',
      padding: '30px',
      textAlign: 'center',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '15px',
      position: 'relative',
      overflow: 'hidden',
      animation: 'fadeInUp 0.6s ease-out',
      animationFillMode: 'both',
    },
    medicineCardBefore: {
      content: '""',
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
      transition: 'left 0.5s',
    },
    medicineIcon: {
      fontSize: '4rem',
      marginBottom: '10px',
      animation: 'bounce 2s infinite',
      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
    },
    medicineName: {
      color: '#1a1a1a',
      fontSize: '1.4rem',
      margin: '10px 0 5px',
      fontWeight: '700',
      letterSpacing: '-0.3px',
    },
    medicineFormula: {
      color: '#666',
      fontSize: '0.95rem',
      fontStyle: 'italic',
      margin: '5px 0',
      fontFamily: 'monospace',
      background: '#f8f9fa',
      padding: '5px 10px',
      borderRadius: '8px',
      display: 'inline-block',
    },
    medicinePrice: {
      color: '#667eea',
      fontSize: '1.8rem',
      fontWeight: '800',
      margin: '15px 0',
      textShadow: '0 2px 4px rgba(102, 126, 234, 0.2)',
    },
    addBtn: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '600',
      marginTop: 'auto',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
      position: 'relative',
      overflow: 'hidden',
    },
    cartSidebar: {
      width: '380px',
      background: 'white',
      borderRadius: '20px',
      padding: '30px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
      height: 'fit-content',
      position: 'sticky',
      top: '20px',
      animation: 'slideInRight 0.6s ease-out',
    },
    cartHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '25px',
      paddingBottom: '20px',
      borderBottom: '3px solid #f0f0f0',
    },
    cartTitle: {
      color: '#1a1a1a',
      fontSize: '1.5rem',
      fontWeight: '700',
      letterSpacing: '-0.5px',
    },
    cartItems: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      marginBottom: '25px',
      maxHeight: '450px',
      overflowY: 'auto',
    },
    cartItem: {
      padding: '18px',
      border: '2px solid #f0f0f0',
      borderRadius: '12px',
      transition: 'all 0.3s ease',
    },
    cartItemInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '12px',
    },
    cartItemName: {
      fontWeight: '600',
      color: '#1a1a1a',
      marginBottom: '4px',
      fontSize: '1rem',
    },
    cartItemPrice: {
      fontSize: '0.9rem',
      color: '#666',
    },
    cartItemControls: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      flexWrap: 'wrap',
    },
    quantityBtn: {
      width: '35px',
      height: '35px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease',
      boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)',
    },
    quantity: {
      minWidth: '40px',
      textAlign: 'center',
      fontWeight: '600',
      fontSize: '1rem',
      color: '#1a1a1a',
    },
    removeBtn: {
      padding: '8px 14px',
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      color: 'white',
      borderRadius: '8px',
      fontSize: '0.9rem',
      marginLeft: 'auto',
      transition: 'all 0.3s ease',
      boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
    },
    cartTotal: {
      fontSize: '1.5rem',
      color: '#1a1a1a',
      marginBottom: '20px',
      textAlign: 'center',
      fontWeight: '700',
      padding: '15px',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      borderRadius: '12px',
    },
    checkoutBtn: {
      width: '100%',
      padding: '16px',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      color: 'white',
      borderRadius: '14px',
      fontSize: '1.1rem',
      fontWeight: '700',
      transition: 'all 0.25s ease',
      boxShadow: '0 8px 24px rgba(79, 70, 229, 0.35)',
      letterSpacing: '0.5px',
      border: 'none',
      cursor: 'pointer',
    },
    checkoutModal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '20px',
      backdropFilter: 'blur(5px)',
      animation: 'fadeIn 0.3s ease-out',
    },
    checkoutCard: {
      background: 'linear-gradient(180deg, #ffffff 0%, #fafbff 100%)',
      color: '#1e293b',
      borderRadius: '24px',
      padding: '40px',
      maxWidth: '550px',
      width: '100%',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: '0 24px 60px rgba(79, 70, 229, 0.15), 0 0 0 1px rgba(99, 102, 241, 0.06)',
      animation: 'scaleIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    },
    formGroup: {
      marginBottom: '25px',
    },
    formLabel: {
      display: 'block',
      marginBottom: '10px',
      fontWeight: '600',
      color: '#1e293b',
      fontSize: '1rem',
      letterSpacing: '-0.2px',
    },
    formInput: {
      width: '100%',
      padding: '14px 18px',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '1rem',
      color: '#1e293b',
      transition: 'all 0.25s ease',
      background: '#f8fafc',
    },
    formTextarea: {
      width: '100%',
      padding: '14px 18px',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '1rem',
      minHeight: '100px',
      resize: 'vertical',
      color: '#1e293b',
      transition: 'all 0.25s ease',
      background: '#f8fafc',
      fontFamily: 'inherit',
    },
    deliveryOptions: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    deliveryOption: {
      padding: '18px',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      cursor: 'pointer',
      transition: 'all 0.25s ease',
      background: '#f8fafc',
      color: '#334155',
      fontWeight: 500,
      fontSize: '1rem',
    },
    deliveryOptionSelected: {
      borderColor: '#4f46e5',
      background: 'linear-gradient(135deg, #eef2ff 0%, #e9d5ff 100%)',
      boxShadow: '0 4px 20px rgba(79, 70, 229, 0.2)',
      color: '#1e293b',
      fontWeight: 600,
    },
    checkbox: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginTop: '20px',
      padding: '15px',
      background: '#f8fafc',
      borderRadius: '14px',
      cursor: 'pointer',
      transition: 'all 0.25s ease',
      color: '#334155',
      border: '2px solid #e2e8f0',
    },
    orderSummary: {
      marginTop: '25px',
      paddingTop: '25px',
      borderTop: '3px solid #f0f0f0',
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '12px',
      color: '#475569',
      fontSize: '1rem',
    },
    summaryTotal: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
      paddingTop: '20px',
      borderTop: '2px solid #e0e0e0',
      fontSize: '1.4rem',
      fontWeight: '700',
      color: '#1a1a1a',
      letterSpacing: '-0.5px',
    },
    placeOrderBtn: {
      width: '100%',
      padding: '16px',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      color: 'white',
      borderRadius: '14px',
      fontSize: '1.1rem',
      fontWeight: '700',
      marginTop: '25px',
      transition: 'all 0.25s ease',
      boxShadow: '0 8px 24px rgba(79, 70, 229, 0.4)',
      letterSpacing: '0.5px',
      border: 'none',
      cursor: 'pointer',
    },
    emptyState: {
      gridColumn: '1 / -1',
      textAlign: 'center',
      padding: '80px 20px',
      color: '#999',
      fontSize: '1.3rem',
      fontWeight: '500',
    },
    noResults: {
      gridColumn: '1 / -1',
      textAlign: 'center',
      padding: '60px 20px',
      color: '#999',
      fontSize: '1.2rem',
      fontWeight: '500',
    },
  }

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.2) !important;
        }
        .place-order-btn:hover {
          box-shadow: 0 12px 32px rgba(79, 70, 229, 0.5) !important;
        }
        button:active {
          transform: translateY(-1px);
        }
        .medicine-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 40px rgba(79, 70, 229, 0.25) !important;
        }
        .medicine-card:hover::before {
          left: 100%;
        }
        input:focus, textarea:focus {
          border-color: #4f46e5 !important;
          background: white !important;
          box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.15) !important;
        }
        .cart-item:hover {
          border-color: #a5b4fc;
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.15);
        }
        .quantity-btn:hover {
          transform: scale(1.1);
        }
        .remove-btn:hover {
          transform: scale(1.05);
        }
        .checkbox:hover {
          background: #e9ecef;
        }
        .delivery-option:hover {
          border-color: #667eea;
          transform: translateX(5px);
        }
      `}</style>

      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.headerTitle}>
            <FontAwesomeIcon icon={faWandMagicSparkles} style={{ fontSize: '1.6rem' }} /> Madrush - Order Medicines
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={toggleEmergency}
              style={{
                ...styles.homeBtn,
                background: isEmergency ? 'rgba(255,255,255,0.35)' : 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255,255,255,0.5)',
                padding: '10px 16px',
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.9rem',
              }}
            >
              <FontAwesomeIcon icon={faCircleExclamation} style={{ fontSize: '1rem' }} />
              {isEmergency ? 'Emergency ON' : 'Emergency mode'}
            </button>
            <Link to="/" style={styles.homeBtn}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      {isEmergency && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(127, 29, 29, 0.95)',
            color: '#fef2f2',
            padding: '12px 24px',
            textAlign: 'center',
            fontWeight: 600,
            borderBottom: '2px solid #fca5a5',
          }}
        >
          🚨 Emergency mode — 15-min priority delivery available at checkout
        </motion.div>
      )}

      <div style={styles.content}>
        <div style={{ flex: 1 }}>
          <div style={styles.searchSection}>
            <div style={styles.searchContainer}>
              <input
                type="text"
                placeholder="Search medicines by name or formula..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.searchInput}
              />
              <FontAwesomeIcon icon={faMagnifyingGlass} style={{ ...styles.searchIcon, fontSize: '1.15rem' }} />
            </div>
          </div>

          {favoriteIds.length > 0 && (
            <div style={{ marginBottom: '28px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1a1a1a', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                
              </h2>
              <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px', flexWrap: 'wrap' }}>
                {medicines.filter((m) => favoriteIds.includes(m.id)).map((medicine) => (
                  <motion.div
                    key={medicine.id}
                    style={{
                      ...styles.medicineCard,
                      minWidth: '200px',
                      maxWidth: '220px',
                      position: 'relative',
                      cursor: 'pointer',
                    }}
                    whileHover={{ y: -4 }}
                    onClick={() => navigate(`/medicines/${medicine.id}`)}
                  >
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(medicine.id) }}
                      style={{
                        position: 'absolute', top: '10px', right: '10px',
                        background: 'transparent', border: 'none', padding: '4px', cursor: 'pointer', color: '#ef4444',
                      }}
                      aria-label="Remove from favorites"
                    >
                      <FontAwesomeIcon icon={faHeart} style={{ color: '#ef4444', fontSize: '1rem' }} />
                    </button>
                    <div style={styles.medicineIcon}>
                    {medicine.icon ? (
                      medicine.icon
                    ) : (
                      <FontAwesomeIcon icon={faPills} style={{ fontSize: '1.75rem', color: '#6366f1' }} />
                    )}
                  </div>
                    <h3 style={styles.medicineName}>{medicine.name}</h3>
                    <p style={styles.medicinePrice}>Rs. {medicine.price}</p>
                    <button
                      type="button"
                      style={{ ...styles.addBtn, marginTop: '8px' }}
                      onClick={(e) => { e.stopPropagation(); addToCart(medicine) }}
                    >
                      Add to Cart
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div style={styles.medicinesGrid}>
            {filteredMedicines.length === 0 ? (
              <div style={styles.noResults}>
                {searchQuery ? `No medicines found for "${searchQuery}"` : 'No medicines available'}
              </div>
            ) : (
              filteredMedicines.map((medicine, index) => (
                <motion.div
                  key={medicine.id}
                  className="medicine-card"
                  style={{
                    ...styles.medicineCard,
                    position: 'relative',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(medicine.id) }}
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '14px',
                      background: 'transparent',
                      border: 'none',
                      padding: '6px',
                      cursor: 'pointer',
                      color: favoriteIds.includes(medicine.id) ? '#ef4444' : '#9ca3af',
                    }}
                    aria-label="Favorite"
                  >
                    <FontAwesomeIcon
                      icon={favoriteIds.includes(medicine.id) ? faHeart : faHeartRegular}
                      style={{
                        fontSize: '1.2rem',
                        color: favoriteIds.includes(medicine.id) ? '#ef4444' : '#9ca3af',
                      }}
                    />
                  </button>
                  <div style={styles.medicineIcon}>
                    {medicine.icon ? (
                      medicine.icon
                    ) : (
                      <FontAwesomeIcon icon={faPills} style={{ fontSize: '1.75rem', color: '#6366f1' }} />
                    )}
                  </div>
                  <h3 style={styles.medicineName}>{medicine.name}</h3>
                  <p style={styles.medicineFormula}>{medicine.formula}</p>
                  <p style={styles.medicinePrice}>Rs. {medicine.price}</p>
                  <div style={{ display: 'flex', gap: '10px', width: '100%', marginTop: 'auto' }}>
                    <button
                      style={{ ...styles.addBtn, flex: 1 }}
                      onClick={() => addToCart(medicine)}
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      style={{
                        flex: 1,
                        padding: '14px',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb',
                        background: 'white',
                        color: '#4b5563',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                      }}
                      onClick={() => navigate(`/medicines/${medicine.id}`)}
                    >
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {cart.length > 0 && (
          <div style={styles.cartSidebar}>
            <div style={styles.cartHeader}>
              <FontAwesomeIcon icon={faCartShopping} style={{ fontSize: '1.6rem' }} />
              <h2 style={styles.cartTitle}>Cart ({cart.length})</h2>
            </div>
            <div style={styles.cartItems}>
              {cart.map((item) => (
                <div key={item.id} className="cart-item" style={styles.cartItem}>
                  <div style={styles.cartItemInfo}>
                    <span style={{ fontSize: '1.8rem' }}>{item.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={styles.cartItemName}>{item.name}</p>
                      <p style={styles.cartItemPrice}>Rs. {item.price} each</p>
                    </div>
                  </div>
                  <div style={styles.cartItemControls}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                      style={styles.quantityBtn}
                    >
                      <FontAwesomeIcon icon={faMinus} />
                    </button>
                    <span style={styles.quantity}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                      style={styles.quantityBtn}
                    >
                      <FontAwesomeIcon icon={faPlus} />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="remove-btn"
                      style={styles.removeBtn}
                    >
                      <FontAwesomeIcon icon={faXmark} style={{ fontSize: '0.9rem' }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={styles.cartTotal}>
              <strong>Total: Rs. {getSubtotal()}</strong>
            </div>
            <button
              onClick={openCheckout}
              style={styles.checkoutBtn}
            >
              Proceed to Checkout <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        )}
      </div>

      {lastPlacedOrder && (
        <div style={styles.checkoutModal} onClick={() => setLastPlacedOrder(null)}>
          <div style={{ ...styles.checkoutCard, maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <FontAwesomeIcon icon={faCircleCheck} style={{ fontSize: '2rem', color: 'white' }} />
              </div>
              <h2 style={{ color: '#1e293b', fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>Order Placed!</h2>
              <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Save your Order ID to track delivery</p>
            </div>
            <div style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)', borderRadius: 16, padding: 24, marginBottom: 24, border: '2px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <FontAwesomeIcon icon={faBox} style={{ fontSize: '1.35rem', color: '#6366f1' }} />
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b' }}>Order #{lastPlacedOrder.id}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: '#64748b' }}>Status</span>
                  <span style={{ fontWeight: 600, color: '#d97706' }}>Pending</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: '#64748b' }}>Delivery</span>
                  <span style={{ fontWeight: 600 }}>{lastPlacedOrder.deliveryOption === '10min' ? 'Express (10 min)' : 'Standard (30 min)'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: '#64748b' }}>Address</span>
                  <span style={{ fontWeight: 500, maxWidth: 200, textAlign: 'right' }}>{lastPlacedOrder.address}</span>
                </div>
              </div>
              <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: 16 }}>
                <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: 8 }}>Items</div>
                {(lastPlacedOrder.items || []).map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', marginBottom: 6 }}>
                    <span>{item.icon || '💊'} {item.name} × {item.quantity}</span>
                    <span style={{ fontWeight: 600 }}>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '2px solid #e2e8f0', marginTop: 16, paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, color: '#1e293b' }}>
                <span>Total</span>
                <span>Rs. {Number(lastPlacedOrder.total || 0).toFixed(2)}</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: 20, textAlign: 'center' }}>
              Use <strong>Track Order</strong> on the home page to check status
            </p>
            <button
              onClick={() => setLastPlacedOrder(null)}
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: 'white',
                border: 'none',
                borderRadius: 12,
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {showCheckout && (
        <div style={styles.checkoutModal} onClick={() => setShowCheckout(false)}>
          <div style={styles.checkoutCard} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: '30px', color: '#1e293b', fontSize: '1.8rem', fontWeight: '800', letterSpacing: '-0.5px' }}>Place Order</h2>
            <form onSubmit={handlePlaceOrder}>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Customer Name</label>
                <input
                  type="text"
                  value={orderForm.customerName}
                  onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                  required
                  style={styles.formInput}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Delivery Address</label>
                <textarea
                  value={orderForm.address}
                  onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                  required
                  style={styles.formTextarea}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Phone Number</label>
                <input
                  type="tel"
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                  required
                  style={styles.formInput}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Delivery Option</label>
                <div style={styles.deliveryOptions}>
                  <label
                    className="delivery-option"
                    style={{
                      ...styles.deliveryOption,
                      ...(orderForm.deliveryOption === '30min' ? styles.deliveryOptionSelected : {})
                    }}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value="30min"
                      checked={orderForm.deliveryOption === '30min'}
                      onChange={(e) => setOrderForm({ ...orderForm, deliveryOption: e.target.value })}
                      style={{ marginRight: '12px', width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                    Standard Delivery (30 min) - Rs. 50
                  </label>
                  <label
                    className="delivery-option"
                    style={{
                      ...styles.deliveryOption,
                      ...(orderForm.deliveryOption === '10min' ? styles.deliveryOptionSelected : {})
                    }}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value="10min"
                      checked={orderForm.deliveryOption === '10min'}
                      onChange={(e) => setOrderForm({ ...orderForm, deliveryOption: e.target.value })}
                      style={{ marginRight: '12px', width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                    Express Delivery (10 min) - Rs. 100
                  </label>
                </div>
              </div>
              <div className="checkbox" style={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={orderForm.includeDonation}
                  onChange={(e) => setOrderForm({ ...orderForm, includeDonation: e.target.checked })}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                <label style={{ cursor: 'pointer', fontWeight: '500' }}>Add 5% donation</label>
              </div>
              <div style={styles.orderSummary}>
                <div style={styles.summaryRow}>
                  <span>Subtotal:</span>
                  <span>Rs. {getSubtotal()}</span>
                </div>
                <div style={styles.summaryRow}>
                  <span>Delivery:</span>
                  <span>Rs. {getDeliveryFee()}</span>
                </div>
                {orderForm.includeDonation && (
                  <div style={{ ...styles.summaryRow, color: '#6366f1', fontWeight: '600' }}>
                    <span>Donation (5%):</span>
                    <span>Rs. {getDonation().toFixed(2)}</span>
                  </div>
                )}
                <div style={styles.summaryTotal}>
                  <span>Total:</span>
                  <span>Rs. {getTotal().toFixed(2)}</span>
                </div>
              </div>
              <button type="submit" className="place-order-btn" style={styles.placeOrderBtn}>
                Place Order
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomerMedicines
