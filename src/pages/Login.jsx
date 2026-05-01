import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faUserCircle, faLock, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../context/AuthContext'

const roleOptions = [
  { value: 'user', label: 'Pharmacy' },
  { value: 'driver', label: 'Rider' },
  { value: 'admin', label: 'Admin' },
]

const PHARMACY_IMG_HERO =
  'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=85'
// Riders on a winding road — heavy bikes / group ride vibe (not generic stock)
const RIDER_IMG_HERO =
  'https://images.unsplash.com/photo-1449426468159-96d4d86843e9?auto=format&fit=crop&w=1400&q=85'
const ADMIN_IMG_HERO =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85'

const LoginVisualWaves = () => (
  <div className="login-visual-waves" aria-hidden>
    <svg className="login-wave-svg login-wave-a" viewBox="0 0 1440 90" preserveAspectRatio="none">
      <path
        fill="rgba(255,255,255,0.16)"
        d="M0,56 C220,22 440,78 660,48 S1100,28 1440,52 L1440,90 L0,90 Z"
      />
    </svg>
    <svg className="login-wave-svg login-wave-b" viewBox="0 0 1440 70" preserveAspectRatio="none">
      <path
        fill="rgba(255,255,255,0.09)"
        d="M0,44 C280,12 560,62 840,38 S1260,52 1440,36 L1440,70 L0,70 Z"
      />
    </svg>
    <div className="login-visual-lines" />
  </div>
)

const LoginVisualPharmacy = () => (
  <div className="login-visual-inner login-visual-pharmacy">
    <img className="login-visual-hero" src={PHARMACY_IMG_HERO} alt="" loading="lazy" />
    <div className="login-visual-gradient login-visual-gradient--teal" />
    <LoginVisualWaves />
    <div className="login-visual-caption">
      <p className="login-visual-title">Manage your pharmacy</p>
      <p className="login-visual-sub">Stock, orders, and patients — one secure dashboard after you sign in.</p>
    </div>
  </div>
)

const LoginVisualRider = () => (
  <div className="login-visual-inner login-visual-rider">
    <img className="login-visual-hero" src={RIDER_IMG_HERO} alt="" loading="lazy" />
    <div className="login-visual-gradient login-visual-gradient--violet" />
    <LoginVisualWaves />
    <div className="login-visual-caption">
      <p className="login-visual-title">Hit the road with confidence</p>
      <p className="login-visual-sub">Accept deliveries, update status, and keep customers in the loop.</p>
    </div>
  </div>
)

const LoginVisualAdmin = () => (
  <div className="login-visual-inner login-visual-admin">
    <img className="login-visual-hero" src={ADMIN_IMG_HERO} alt="" loading="lazy" />
    <div className="login-visual-gradient login-visual-gradient--navy" />
    <LoginVisualWaves />
    <div className="login-visual-caption">
      <p className="login-visual-title">Command center</p>
      <p className="login-visual-sub">Approve partners, watch orders, and keep Madrush running smoothly.</p>
    </div>
  </div>
)

const Login = () => {
  const [selectedRole, setSelectedRole] = useState('user')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const successMessage = location.state?.message

  const getRedirect = (role) => {
    if (role === 'admin') return '/admin'
    if (role === 'driver') return '/driver'
    if (role === 'user') return '/user-dashboard'
    return '/'
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const result = await login(username, password, selectedRole)
      const err = result?.error
      const userData = result?.user
      if (err) {
        setError(err?.message || err?.msg || 'Invalid username or password.')
        return
      }
      if (!userData) {
        setError('Login failed. Please try again.')
        return
      }
      navigate(getRedirect(userData.role), { replace: true })
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const renderVisual = () => {
    if (selectedRole === 'driver') return <LoginVisualRider />
    if (selectedRole === 'admin') return <LoginVisualAdmin />
    return <LoginVisualPharmacy />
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
      maxWidth: '920px',
      display: 'flex',
      alignItems: 'stretch',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 24px 64px rgba(0, 0, 0, 0.28)',
      position: 'relative',
      zIndex: 1,
      animation: 'loginSlideIn 0.5s ease-out',
    },
    formColumn: {
      flex: '1 1 380px',
      background: 'white',
      padding: '32px 36px',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
    },
    visualColumn: {
      flex: '1 1 340px',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
    },
    backBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '16px',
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
      marginBottom: '8px',
      fontWeight: 'bold',
    },
    subtitle: {
      textAlign: 'center',
      color: '#666',
      marginBottom: '22px',
      fontSize: '0.95rem',
    },
    roleSelection: {
      marginBottom: '20px',
    },
    roleLabel: {
      marginBottom: '10px',
      color: '#333',
      fontSize: '0.95rem',
      fontWeight: '500',
    },
    roleButtons: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
    },
    roleBtn: {
      flex: 1,
      padding: '10px 14px',
      border: '2px solid #e0e0e0',
      background: 'white',
      borderRadius: '8px',
      fontSize: '0.88rem',
      fontWeight: '500',
      color: '#666',
      transition: 'all 0.3s ease',
      minWidth: '90px',
      cursor: 'pointer',
    },
    roleBtnActive: {
      background: '#667eea',
      color: 'white',
      border: '2px solid #667eea',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    label: {
      fontWeight: '500',
      color: '#333',
      fontSize: '0.92rem',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    input: {
      padding: '12px 15px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.3s ease',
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
    loginBtn: {
      padding: '14px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '8px',
      fontSize: '1.05rem',
      fontWeight: '600',
      marginTop: '6px',
      transition: 'all 0.3s ease',
      border: 'none',
      cursor: 'pointer',
    },
    signupLink: {
      textAlign: 'center',
      marginTop: '18px',
      color: '#666',
      fontSize: '0.92rem',
    },
    signupLinkBtn: {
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
      padding: '12px 15px',
      paddingRight: '46px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.3s ease',
      width: '100%',
      boxSizing: 'border-box',
    },
    eyeBtn: {
      position: 'absolute',
      right: '10px',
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
    },
  }

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes loginSlideIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .login-shell form button[type="submit"]:hover {
          transform: translateY(-2px);
        }
        input:focus {
          border-color: #667eea !important;
        }
        .login-visual-inner {
          flex: 1;
          width: 100%;
          min-height: 460px;
          position: relative;
          box-sizing: border-box;
          overflow: hidden;
          background: #0f172a;
        }
        .login-visual-pharmacy { background: #0f766e; }
        .login-visual-admin { background: #1e3a5f; }
        .login-visual-rider { background: #4c1d95; }
        .login-visual-hero {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          animation: loginKenburns 20s ease-in-out infinite alternate;
        }
        @keyframes loginKenburns {
          from { transform: scale(1); }
          to { transform: scale(1.06); }
        }
        .login-visual-gradient {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }
        .login-visual-gradient--teal {
          background: linear-gradient(
            165deg,
            rgba(15, 118, 110, 0.2) 0%,
            transparent 38%,
            rgba(15, 118, 110, 0.5) 72%,
            rgba(15, 118, 110, 0.93) 100%
          );
        }
        .login-visual-gradient--violet {
          background: linear-gradient(
            165deg,
            rgba(76, 29, 149, 0.35) 0%,
            transparent 40%,
            rgba(46, 16, 100, 0.65) 75%,
            rgba(30, 10, 70, 0.94) 100%
          );
        }
        .login-visual-gradient--navy {
          background: linear-gradient(
            165deg,
            rgba(30, 58, 95, 0.4) 0%,
            transparent 35%,
            rgba(15, 23, 42, 0.55) 70%,
            rgba(15, 23, 42, 0.92) 100%
          );
        }
        .login-visual-waves {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 100px;
          z-index: 1;
          pointer-events: none;
        }
        .login-wave-svg {
          position: absolute;
          left: 50%;
          width: 130%;
          min-width: 800px;
          height: auto;
          display: block;
        }
        .login-wave-a {
          bottom: 52px;
          animation: loginWaveDrift 14s ease-in-out infinite;
        }
        .login-wave-b {
          bottom: 36px;
          animation: loginWaveDrift 18s ease-in-out infinite reverse;
        }
        @keyframes loginWaveDrift {
          0%, 100% { transform: translateX(-50%) translateX(0); }
          50% { transform: translateX(-50%) translateX(-32px); }
        }
        .login-visual-lines {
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
          animation: loginLinesMove 18s linear infinite;
        }
        @keyframes loginLinesMove {
          from { background-position: 0 0; }
          to { background-position: 20px 20px; }
        }
        .login-visual-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 2;
          padding: 28px 22px 24px;
          color: #f8fafc;
          text-shadow: 0 2px 16px rgba(0,0,0,0.45);
        }
        .login-visual-pharmacy .login-visual-caption { color: #ecfdf5; }
        .login-visual-title {
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0 0 8px;
        }
        .login-visual-sub {
          font-size: 0.88rem;
          margin: 0;
          opacity: 0.96;
          line-height: 1.5;
          max-width: 340px;
        }
        @media (max-width: 860px) {
          .login-shell { flex-direction: column; max-width: 440px; }
          .login-visual-col { min-height: 260px; order: -1; }
          .login-visual-inner { min-height: 260px; }
        }
      `}</style>

      <div className="login-shell" style={styles.shell}>
        <div style={styles.formColumn} className="login-card">
          <Link to="/" style={styles.backBtn}>
            <FontAwesomeIcon icon={faArrowLeft} /> Back to Home
          </Link>

          <h1 style={styles.title}>Login</h1>
          <p style={styles.subtitle}>Welcome back to Madrush</p>

          <div style={styles.roleSelection}>
            <label style={styles.roleLabel}>Login As:</label>
            <div style={styles.roleButtons}>
              {roleOptions.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  style={{
                    ...styles.roleBtn,
                    ...(selectedRole === role.value ? styles.roleBtnActive : {}),
                  }}
                  onClick={() => setSelectedRole(role.value)}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>
                <FontAwesomeIcon icon={faUserCircle} fixedWidth /> Username
              </label>
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>
                <FontAwesomeIcon icon={faLock} fixedWidth /> Password
              </label>
              <div style={styles.passwordWrap}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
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

            {successMessage && <div style={styles.success}>{successMessage}</div>}
            {error && <div style={styles.error}>{error}</div>}

            <button type="submit" style={styles.loginBtn} disabled={submitting}>
              {submitting ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div style={styles.signupLink}>
            Don&apos;t have an account?{' '}
            <Link to="/signup" style={styles.signupLinkBtn}>
              Sign Up
            </Link>
          </div>
        </div>

        <div className="login-visual-col" style={styles.visualColumn}>
          {renderVisual()}
        </div>
      </div>
    </div>
  )
}

export default Login
