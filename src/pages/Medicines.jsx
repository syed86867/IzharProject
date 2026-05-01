import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightFromBracket, faCartShopping } from '@fortawesome/free-solid-svg-icons'
import './Medicines.css'

const Medicines = () => {
  const { user, logout } = useAuth()
  const { medicines } = useApp()
  const navigate = useNavigate()
  const [cart, setCart] = useState([])

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  const addToCart = (medicine) => {
    const existingItem = cart.find(item => item.id === medicine.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === medicine.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...medicine, quantity: 1 }])
    }
  }

  const removeFromCart = (medicineId) => {
    setCart(cart.filter(item => item.id !== medicineId))
  }

  const updateQuantity = (medicineId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(medicineId)
    } else {
      setCart(cart.map(item =>
        item.id === medicineId ? { ...item, quantity } : item
      ))
    }
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty')
      return
    }
    navigate('/orders', { state: { cart } })
  }

  return (
    <div className="medicines-page">
      <header className="medicines-header">
        <div className="header-content">
          <h1>Madrush - Medicines</h1>
          <div className="header-actions">
            <button onClick={() => navigate('/user-dashboard')} className="orders-btn">
              My Orders
            </button>
            <div className="user-info">
              <span>Welcome, {user?.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                <FontAwesomeIcon icon={faRightFromBracket} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="medicines-content">
        <div className="medicines-grid">
          {medicines.length === 0 ? (
            <p className="empty-state">No medicines available</p>
          ) : (
            medicines.map((medicine) => (
              <div key={medicine.id} className="medicine-card">
                <div className="medicine-icon-large">{medicine.icon}</div>
                <h3>{medicine.name}</h3>
                <p className="medicine-formula">{medicine.formula}</p>
                <p className="medicine-price">Rs. {medicine.price}</p>
                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(medicine)}
                >
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-sidebar">
            <div className="cart-header">
              <FontAwesomeIcon icon={faCartShopping} style={{ fontSize: '1.5rem' }} />
              <h2>Cart ({cart.length})</h2>
            </div>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <span className="cart-icon">{item.icon}</span>
                    <div>
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-price">Rs. {item.price} each</p>
                    </div>
                  </div>
                  <div className="cart-item-controls">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="remove-btn"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                <strong>Total: Rs. {getTotalPrice()}</strong>
              </div>
              <button onClick={handleCheckout} className="checkout-btn">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Medicines

