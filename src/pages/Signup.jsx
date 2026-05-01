import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowLeft,
  faLock,
  faUserCircle,
  faUser,
  faPhone,
  faBuilding,
  faLocationDot,
  faIdCard,
  faEye,
  faEyeSlash,
} from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../context/AuthContext'

const roleOptions = [
  { value: 'user', label: 'Pharmacy' },
  { value: 'driver', label: 'Rider' },
]

const PHARMACY_IMG_HERO = '/images/pharmacy-hero.jpg'
const RIDER_IMG_HERO = '/images/rider-hero.jpg'

const SignupVisualWaves = () => (
  <div className="signup-visual-waves" aria-hidden>
    <svg className="signup-wave-svg signup-wave-a" viewBox="0 0 1440 90" preserveAspectRatio="none">
      <path
        fill="rgba(255,255,255,0.16)"
        d="M0,56 C220,22 440,78 660,48 S1100,28 1440,52 L1440,90 L0,90 Z"
      />
    </svg>
    <svg className="signup-wave-svg signup-wave-b" viewBox="0 0 1440 70" preserveAspectRatio="none">
      <path
        fill="rgba(255,255,255,0.09)"
        d="M0,44 C280,12 560,62 840,38 S1260,52 1440,36 L1440,70 L0,70 Z"
      />
    </svg>
    <div className="signup-visual-lines" />
  </div>
)

const SignupVisualPharmacy = () => (
  <div className="signup-visual-inner signup-visual-pharmacy">
    <img className="signup-visual-hero" src={PHARMACY_IMG_HERO} alt="" loading="lazy" />
    <div className="signup-visual-gradient signup-visual-gradient--teal" />
    <SignupVisualWaves />
    <div className="signup-visual-caption">
      <p className="signup-visual-title">Your pharmacy on Madrush</p>
      <p className="signup-visual-sub">Trusted care, visible to every patient</p>
    </div>
  </div>
)

const SignupVisualRider = () => (
  <div className="signup-visual-inner signup-visual-rider">
    <img className="signup-visual-hero" src={RIDER_IMG_HERO} alt="" loading="lazy" />
    <div className="signup-visual-gradient signup-visual-gradient--violet" />
    <SignupVisualWaves />
    <div className="signup-visual-caption">
      <p className="signup-visual-title">Deliver with Madrush</p>
      <p className="signup-visual-sub">Helmet on, safety first — every ride</p>
    </div>
  </div>
)

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    contactName: '',
    phone: '',
    pharmacyName: '',
    location: '',
    pharmacyLicense: '',
    driverLicense: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (formData.role === 'user') {
      if (!formData.contactName.trim() || !formData.phone.trim() || !formData.pharmacyName.trim()) {
        setError('Please fill contact name, phone, and pharmacy name.')
        return
      }
      if (!formData.location.trim()) {
        setError('Please enter pharmacy location.')
        return
      }
    }
    if (formData.role === 'driver') {
      if (!formData.contactName.trim() || !formData.phone.trim()) {
        setError('Please fill full name and phone.')
        return
      }
      if (!formData.driverLicense.trim()) {
        setError('Please enter license / ID number.')
        return
      }
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setSubmitting(true)

    try {
      const { user, error: signupErr } = await signup({
        username: formData.username,
        password: formData.password,
        role: formData.role,
        name: formData.contactName,
        phone: formData.phone,
        pharmacyName: formData.role === 'user' ? formData.pharmacyName : undefined,
        location: formData.role === 'user' ? formData.location : undefined,
        pharmacyLicense: formData.role === 'user' ? formData.pharmacyLicense : undefined,
        driverLicense: formData.role === 'driver' ? formData.driverLicense : undefined,
      })

      if (signupErr) {
        setError(signupErr.message || 'Unable to sign up. Please try again.')
        return
      }

      if (!user) {
        setError('Sign up failed. Please try again.')
        return
      }

      setSuccess('Account created successfully!')
      navigate('/login', { state: { message: 'Account created. You can access your dashboard after admin approval.' } })
    } finally {
      setSubmitting(false)
    }
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    },
    shell: {
      width: '100%',
      maxWidth: '980px',
      display: 'flex',
      alignItems: 'stretch',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 24px 64px rgba(0, 0, 0, 0.28)',
      position: 'relative',
      zIndex: 1,
      animation: 'slideIn 0.5s ease-out',
    },
    formColumn: {
      flex: '1 1 420px',
      background: 'white',
      padding: '28px 32px',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
    },
    visualColumn: {
      flex: '1 1 360px',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
    },
    backBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '14px',
      background: 'transparent',
      color: '#667eea',
      fontSize: '0.95rem',
      padding: '8px 0',
      textDecoration: 'none',
    },
    title: {
      fontSize: '2rem',
      color: '#667eea',
      textAlign: 'center',
      marginBottom: '6px',
      fontWeight: 'bold',
    },
    subtitle: {
      textAlign: 'center',
      color: '#666',
      marginBottom: '20px',
      fontSize: '0.95rem',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
    },
    label: {
      fontWeight: '500',
      color: '#333',
      fontSize: '0.88rem',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    input: {
      padding: '10px 12px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '0.95rem',
      transition: 'border-color 0.3s ease',
    },
    select: {
      padding: '10px 12px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '0.95rem',
      transition: 'border-color 0.3s ease',
      background: 'white',
    },
    error: {
      color: '#ef4444',
      fontSize: '0.9rem',
      textAlign: 'center',
      padding: '10px',
      background: '#fee2e2',
      borderRadius: '8px',
    },
    success: {
      color: '#10b981',
      fontSize: '0.9rem',
      textAlign: 'center',
      padding: '10px',
      background: '#d1fae5',
      borderRadius: '8px',
    },
    signupBtn: {
      padding: '12px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '8px',
      fontSize: '1.05rem',
      fontWeight: '600',
      marginTop: '4px',
      transition: 'all 0.3s ease',
      border: 'none',
      cursor: 'pointer',
    },
    loginLink: {
      textAlign: 'center',
      marginTop: '16px',
      color: '#666',
      fontSize: '0.9rem',
    },
    loginLinkBtn: {
      color: '#667eea',
      fontWeight: '600',
      textDecoration: 'none',
      marginLeft: '5px',
    },
    passwordWrap: {
      position: 'relative',
      width: '100%',
    },
    passwordInput: {
      padding: '10px 12px',
      paddingRight: '42px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '0.95rem',
      transition: 'border-color 0.3s ease',
      width: '100%',
      boxSizing: 'border-box',
    },
    eyeBtn: {
      position: 'absolute',
      right: '8px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#64748b',
      fontSize: '1rem',
    },
  }

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .signup-shell form button[type="submit"]:hover {
          transform: translateY(-2px);
        }
        input:focus, select:focus {
          border-color: #667eea !important;
        }
        .signup-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        @media (max-width: 640px) {
          .signup-form-row { grid-template-columns: 1fr; }
        }
        .signup-visual-inner {
          flex: 1;
          width: 100%;
          min-height: 480px;
          position: relative;
          box-sizing: border-box;
          overflow: hidden;
          background: #0f172a;
        }
        .signup-visual-pharmacy { background: #0f766e; }
        .signup-visual-rider { background: #4c1d95; }
        .signup-visual-hero {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          animation: signupKenburns 20s ease-in-out infinite alternate;
        }
        @keyframes signupKenburns {
          from { transform: scale(1); }
          to { transform: scale(1.06); }
        }
        .signup-visual-gradient {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }
        .signup-visual-gradient--teal {
          background: linear-gradient(
            165deg,
            rgba(15, 118, 110, 0.2) 0%,
            transparent 38%,
            rgba(15, 118, 110, 0.5) 72%,
            rgba(15, 118, 110, 0.93) 100%
          );
        }
        .signup-visual-gradient--violet {
          background: linear-gradient(
            165deg,
            rgba(76, 29, 149, 0.35) 0%,
            transparent 40%,
            rgba(46, 16, 100, 0.65) 75%,
            rgba(30, 10, 70, 0.94) 100%
          );
        }
        .signup-visual-waves {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 100px;
          z-index: 1;
          pointer-events: none;
        }
        .signup-wave-svg {
          position: absolute;
          left: 50%;
          width: 130%;
          min-width: 800px;
          height: auto;
          display: block;
        }
        .signup-wave-a {
          bottom: 52px;
          animation: signupWaveDrift 14s ease-in-out infinite;
        }
        .signup-wave-b {
          bottom: 36px;
          animation: signupWaveDrift 18s ease-in-out infinite reverse;
        }
        @keyframes signupWaveDrift {
          0%, 100% { transform: translateX(-50%) translateX(0); }
          50% { transform: translateX(-50%) translateX(-32px); }
        }
        .signup-visual-lines {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 100px;
          background: repeating-linear-gradient(
            -18deg,
            transparent 0,
            transparent 8px,
            rgba(255,255,255,0.07) 8px,
            rgba(255,255,255,0.07) 9px
          );
          background-size: 20px 20px;
          mask-image: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 85%);
          -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 85%);
          animation: signupLinesMove 18s linear infinite;
        }
        @keyframes signupLinesMove {
          from { background-position: 0 0; }
          to { background-position: 20px 20px; }
        }
        .signup-visual-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 2;
          padding: 28px 22px 24px;
          color: #ecfdf5;
          text-shadow: 0 2px 16px rgba(0,0,0,0.45);
        }
        .signup-visual-rider .signup-visual-caption { color: #f5f3ff; }
        .signup-visual-title {
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0 0 8px;
        }
        .signup-visual-sub {
          font-size: 0.88rem;
          margin: 0;
          opacity: 0.96;
          line-height: 1.45;
          max-width: 340px;
        }
        @media (max-width: 880px) {
          .signup-shell { flex-direction: column; max-width: 520px; }
          .signup-visual-col { min-height: 300px; order: -1; }
          .signup-visual-inner { min-height: 300px; }
        }
      `}</style>

      <div className="signup-shell" style={styles.shell}>
        <div style={styles.formColumn}>
          <Link to="/" style={styles.backBtn}>
            <FontAwesomeIcon icon={faArrowLeft} /> Back to Home
          </Link>

          <h1 style={styles.title}>Sign Up</h1>
          <p style={styles.subtitle}>Create your Madrush account</p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div className="signup-form-row">
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  <FontAwesomeIcon icon={faUserCircle} fixedWidth /> Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Username for login"
                  required
                  style={styles.input}
                  autoComplete="username"
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  <FontAwesomeIcon icon={faBuilding} fixedWidth /> Role
                </label>
                <select name="role" value={formData.role} onChange={handleChange} style={styles.select}>
                  {roleOptions.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {formData.role === 'user' && (
              <>
                <div className="signup-form-row">
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      <FontAwesomeIcon icon={faUser} fixedWidth /> Contact / owner
                    </label>
                    <input
                      type="text"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="Account owner name"
                      required
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      <FontAwesomeIcon icon={faPhone} fixedWidth /> Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Contact phone"
                      required
                      style={styles.input}
                    />
                  </div>
                </div>
                <div className="signup-form-row">
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      <FontAwesomeIcon icon={faBuilding} fixedWidth /> Pharmacy name
                    </label>
                    <input
                      type="text"
                      name="pharmacyName"
                      value={formData.pharmacyName}
                      onChange={handleChange}
                      placeholder="e.g. City Medical Store"
                      required
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      <FontAwesomeIcon icon={faIdCard} fixedWidth /> License no.
                    </label>
                    <input
                      type="text"
                      name="pharmacyLicense"
                      value={formData.pharmacyLicense}
                      onChange={handleChange}
                      placeholder="e.g. PH-12345"
                      style={styles.input}
                    />
                  </div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    <FontAwesomeIcon icon={faLocationDot} fixedWidth /> Location / address
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Attock, Block 5"
                    required
                    style={styles.input}
                  />
                </div>
              </>
            )}

            {formData.role === 'driver' && (
              <>
                <div className="signup-form-row">
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      <FontAwesomeIcon icon={faUser} fixedWidth /> Full name
                    </label>
                    <input
                      type="text"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>
                      <FontAwesomeIcon icon={faPhone} fixedWidth /> Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Mobile number"
                      required
                      style={styles.input}
                    />
                  </div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    <FontAwesomeIcon icon={faIdCard} fixedWidth /> License / CNIC / ID
                  </label>
                  <input
                    type="text"
                    name="driverLicense"
                    value={formData.driverLicense}
                    onChange={handleChange}
                    placeholder="Driving license or government ID"
                    required
                    style={styles.input}
                  />
                </div>
              </>
            )}

            <div className="signup-form-row">
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  <FontAwesomeIcon icon={faLock} fixedWidth /> Password
                </label>
                <div style={styles.passwordWrap}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    required
                    minLength="6"
                    style={styles.passwordInput}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={styles.eyeBtn}
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                  </button>
                </div>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  <FontAwesomeIcon icon={faLock} fixedWidth /> Confirm
                </label>
                <div style={styles.passwordWrap}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    required
                    minLength="6"
                    style={styles.passwordInput}
                  />
                  <button
                    type="button"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    style={styles.eyeBtn}
                    onClick={() => setShowConfirmPassword((v) => !v)}
                  >
                    <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                  </button>
                </div>
              </div>
            </div>

            {error && <div style={styles.error}>{error}</div>}
            {success && <div style={styles.success}>{success}</div>}

            <button type="submit" style={styles.signupBtn} disabled={submitting}>
              {submitting ? 'Signing up...' : 'Sign Up'}
            </button>
          </form>

          <div style={styles.loginLink}>
            Already have an account?{' '}
            <Link to="/login" style={styles.loginLinkBtn}>
              Login
            </Link>
          </div>
        </div>

        <div className="signup-visual-col" style={styles.visualColumn}>
          {formData.role === 'user' ? <SignupVisualPharmacy /> : <SignupVisualRider />}
        </div>
      </div>
    </div>
  )
}

export default Signup
