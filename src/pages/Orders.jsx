import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightFromBracket, faArrowLeft, faClock } from '@fortawesome/free-solid-svg-icons'
import './Orders.css'

const Orders = () => {
  const { user, logout } = useAuth()
  const { addOrder } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [cart, setCart] = useState(location.state?.cart || [])
  const [deliveryOption, setDeliveryOption] = useState('30min')
  const [includeDonation, setIncludeDonation] = useState(false)
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/medicines')
    }
  }, [cart, navigate])

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const calculateDonation = () => {
    if (!includeDonation) return 0
    return calculateSubtotal() * 0.05
  }

  const calculateDeliveryFee = () => {
    return deliveryOption === '10min' ? 100 : 50
  }

  const calculateTotal = () => {
    return calculateSubtotal() + calculateDonation() + calculateDeliveryFee()
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    
    if (!address || !phone) {
      alert('Please fill in address and phone number')
      return
    }

    const order = {
      items: cart,
      customerName: user?.name || user?.username || 'Customer',
      address,
      phone,
      subtotal: calculateSubtotal(),
      donation: calculateDonation(),
      deliveryFee: calculateDeliveryFee(),
      total: calculateTotal(),
      deliveryOption,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    await addOrder(order)
    alert('Order placed successfully!')
    navigate('/medicines')
  }

  return (
    <div className="orders-page">
      <header className="orders-header">
        <div className="header-content">
          <div className="header-left">
            <button onClick={() => navigate('/medicines')} className="back-btn">
              <FontAwesomeIcon icon={faArrowLeft} style={{ fontSize: '1.15rem' }} />
              Back to Medicines
            </button>
            <h1>Place Order</h1>
          </div>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="logout-btn">
              <FontAwesomeIcon icon={faRightFromBracket} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="orders-content">
        <div className="order-form-section">
          <form onSubmit={handlePlaceOrder} className="order-form">
            <div className="form-section">
              <h2>Delivery Information</h2>
              <div className="form-group">
                <label htmlFor="address">Delivery Address</label>
                <textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your delivery address"
                  rows="3"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>

            <div className="form-section">
              <h2>Delivery Option</h2>
              <div className="delivery-options">
                <label className={`delivery-option ${deliveryOption === '30min' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="delivery"
                    value="30min"
                    checked={deliveryOption === '30min'}
                    onChange={(e) => setDeliveryOption(e.target.value)}
                  />
                  <div className="option-content">
                    <FontAwesomeIcon icon={faClock} style={{ fontSize: '1.5rem' }} />
                    <div>
                      <strong>Standard Delivery</strong>
                      <p>30 minutes - Rs. 50</p>
                    </div>
                  </div>
                </label>
                <label className={`delivery-option ${deliveryOption === '10min' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="delivery"
                    value="10min"
                    checked={deliveryOption === '10min'}
                    onChange={(e) => setDeliveryOption(e.target.value)}
                  />
                  <div className="option-content">
                    <FontAwesomeIcon icon={faClock} style={{ fontSize: '1.5rem' }} />
                    <div>
                      <strong>Express Delivery</strong>
                      <p>10 minutes - Rs. 100</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="form-section">
              <h2>Donation</h2>
              <label className="donation-checkbox">
                <input
                  type="checkbox"
                  checked={includeDonation}
                  onChange={(e) => setIncludeDonation(e.target.checked)}
                />
                <span>Add 5% donation to order total</span>
              </label>
              {includeDonation && (
                <p className="donation-info">
                  Thank you for your generosity! Your donation of Rs. {calculateDonation().toFixed(2)} will help those in need.
                </p>
              )}
            </div>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.id} className="summary-item">
                <span className="summary-icon">{item.icon}</span>
                <div className="summary-item-details">
                  <p className="summary-item-name">{item.name}</p>
                  <p className="summary-item-quantity">Qty: {item.quantity} × Rs. {item.price}</p>
                </div>
                <p className="summary-item-total">Rs. {item.quantity * item.price}</p>
              </div>
            ))}
          </div>
          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>Rs. {calculateSubtotal()}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee:</span>
              <span>Rs. {calculateDeliveryFee()}</span>
            </div>
            {includeDonation && (
              <div className="summary-row donation-row">
                <span>Donation (5%):</span>
                <span>Rs. {calculateDonation().toFixed(2)}</span>
              </div>
            )}
            <div className="summary-row total-row">
              <span><strong>Total:</strong></span>
              <span><strong>Rs. {calculateTotal().toFixed(2)}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Orders

