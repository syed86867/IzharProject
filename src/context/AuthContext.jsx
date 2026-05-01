import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import bcrypt from 'bcryptjs'

const AuthContext = createContext()

const STORAGE_SESSION = 'madrush_session'

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

const toPublicUser = (row) => ({
  id: row.id,
  username: row.username,
  name: row.name || row.username,
  role: row.role || 'patient',
  phone: row.phone || '',
  pharmacyName: row.pharmacy_name ?? '',
  location: row.location ?? '',
  pharmacyLicense: row.pharmacy_license ?? '',
})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SESSION)
      if (raw) setUser(JSON.parse(raw))
    } catch (e) {}
    setLoading(false)
  }, [])

  const saveSession = (u) => {
    if (u) localStorage.setItem(STORAGE_SESSION, JSON.stringify(u))
    else localStorage.removeItem(STORAGE_SESSION)
  }

  const login = async (username, password, expectedRole = null) => {
    const { data: rows, error } = await supabase
      .from('users')
      .select('*')
      .ilike('username', username.trim())
    if (error) return { error: { message: error.message || 'Login failed.' } }
    const row = rows?.[0]
    if (!row || !row.password_hash) return { error: { message: 'Invalid username or password.' } }
    const ok = bcrypt.compareSync(password, row.password_hash)
    if (!ok) return { error: { message: 'Invalid username or password.' } }
    if (expectedRole && row.role !== expectedRole) {
      return { error: { message: 'Invalid username or password.' } }
    }
    if ((row.role === 'user' || row.role === 'driver') && !row.approved) {
      return { error: { message: 'Admin approval pending.' } }
    }
    const mapped = toPublicUser(row)
    setUser(mapped)
    saveSession(mapped)
    return { user: mapped }
  }

  const setApproved = async (username) => {
    await supabase
      .from('users')
      .update({ approved: true })
      .ilike('username', username.trim())
  }

  const signup = async ({
    username,
    password,
    role,
    name,
    phone,
    pharmacyName,
    location,
    pharmacyLicense,
    driverLicense,
  }) => {
    const un = (username || '').trim().toLowerCase()
    if (!un) return { error: { message: 'Username is required.' } }
    if (!password || password.length < 6) return { error: { message: 'Password must be at least 6 characters.' } }
    if (role === 'admin') return { error: { message: 'Admin signup is not allowed.' } }
    const { data: existing } = await supabase.from('users').select('id').ilike('username', un)
    if (existing && existing.length > 0) return { error: { message: 'This username is already taken.' } }
    const hash = bcrypt.hashSync(password, 10)
    const needsApproval = role === 'user' || role === 'driver'
    const displayName = (name || '').trim() || un
    const phoneVal = (phone || '').trim() || null
    const row = {
      username: un,
      password_hash: hash,
      name: displayName,
      phone: phoneVal,
      role: role || 'patient',
      approved: needsApproval ? false : true,
      pharmacy_name: role === 'user' ? ((pharmacyName || '').trim() || null) : null,
      location: role === 'user' ? ((location || '').trim() || null) : null,
      pharmacy_license:
        role === 'user'
          ? ((pharmacyLicense || '').trim() || null)
          : role === 'driver'
            ? ((driverLicense || '').trim() || null)
            : null,
    }
    const { data, error } = await supabase.from('users').insert(row).select('*').single()
    if (error) return { error: { message: error.message || 'Signup failed.' } }
    const mapped = toPublicUser(data)
    if (!needsApproval) {
      setUser(mapped)
      saveSession(mapped)
    }
    return { user: mapped }
  }

  const logout = () => {
    saveSession(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, setApproved }}>
      {children}
    </AuthContext.Provider>
  )
}
