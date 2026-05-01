import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

const PENDING_ORDERS_KEY = 'madrush_pending_orders'

const loadPendingOrdersFromStorage = () => {
  try {
    const raw = localStorage.getItem(PENDING_ORDERS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {}
  return []
}

const savePendingOrdersToStorage = (list) => {
  try {
    localStorage.setItem(PENDING_ORDERS_KEY, JSON.stringify(list))
  } catch (e) {}
}

// Normalize DB row to app shape (snake_case -> camelCase where needed)
const mapMedicine = (row) => ({
  id: row.id,
  name: row.name,
  formula: row.formula || '',
  price: Number(row.price) || 0,
  icon: row.icon || '💊',
  status: row.status || 'approved',
  uploadedBy: row.uploaded_by ?? row.uploaded_by_username ?? '',
  pharmacy_name: row.pharmacy_name || '',
  current_stock: row.current_stock != null ? Number(row.current_stock) : 0,
  created_at: row.created_at,
})

export const AppProvider = ({ children }) => {
  const [pendingUsers, setPendingUsers] = useState([])
  const [medicines, setMedicines] = useState([])
  const [pendingDrivers, setPendingDrivers] = useState([])
  const [registeredPharmacies, setRegisteredPharmacies] = useState([])
  const [registeredRiders, setRegisteredRiders] = useState([])
  const [orders, setOrders] = useState([])
  const [pendingOrders, setPendingOrders] = useState(() => loadPendingOrdersFromStorage())
  const [donations, setDonations] = useState([])
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    setIsInitialized(true)
  }, [])

  useEffect(() => {
    setPendingOrders(loadPendingOrdersFromStorage())
  }, [isInitialized])

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === PENDING_ORDERS_KEY) setPendingOrders(loadPendingOrdersFromStorage())
    }
    const onFocus = () => setPendingOrders(loadPendingOrdersFromStorage())
    window.addEventListener('storage', onStorage)
    window.addEventListener('focus', onFocus)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('focus', onFocus)
    }
  }, [])

  const fetchOrders = useCallback(async () => {
    try {
      const { data: ordersRows, error: ordersErr } = await supabase
        .from('orders')
        .select('*')
        .order('id', { ascending: false })
      if (ordersErr) {
        console.error('fetchOrders error:', ordersErr)
        setOrders([])
        return
      }
      if (!ordersRows?.length) {
        setOrders([])
        return
      }
      const { data: itemsRows, error: itemsErr } = await supabase
        .from('order_items')
        .select('*')
      if (itemsErr) {
        console.error('fetchOrders order_items error:', itemsErr)
        setOrders([])
        return
      }
      const itemsByOrderId = {}
      for (const it of itemsRows || []) {
        if (!itemsByOrderId[it.order_id]) itemsByOrderId[it.order_id] = []
        itemsByOrderId[it.order_id].push({
          id: it.medicine_id,
          name: it.medicine_name,
          formula: it.formula || '',
          icon: it.icon || '💊',
          price: Number(it.price) || 0,
          quantity: Number(it.quantity) || 1,
          pharmacy_name: it.pharmacy_name || '',
          uploadedBy: it.uploaded_by_username || '',
        })
      }
      const mapped = ordersRows.map((o) => ({
        id: o.id,
        customerName: o.customer_name,
        phone: o.phone,
        address: o.address,
        items: itemsByOrderId[o.id] || [],
        subtotal: Number(o.subtotal) || 0,
        donation: Number(o.donation) || 0,
        deliveryFee: Number(o.delivery_fee) || 0,
        total: Number(o.total) || 0,
        deliveryOption: o.delivery_option || '30min',
        status: o.status || 'pending',
        driverId: o.driver_id,
        driverName: o.driver_name,
        createdAt: o.created_at,
        updatedAt: o.updated_at,
      }))
      setOrders(mapped)
    } catch (e) {
      console.error('fetchOrders exception:', e)
      setOrders([])
    }
  }, [])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const fetchPendingUsers = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, username, name, phone, pharmacy_name, location, pharmacy_license, created_at')
        .eq('role', 'user')
        .or('approved.is.null,approved.eq.false')
        .order('created_at', { ascending: false })
      if (error) {
        console.error('fetchPendingUsers error:', error)
        setPendingUsers([])
        return
      }
      setPendingUsers(data || [])
    } catch (e) {
      console.error('fetchPendingUsers', e)
      setPendingUsers([])
    }
  }, [])

  const fetchPendingDrivers = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, username, name, phone, pharmacy_license, created_at')
        .eq('role', 'driver')
        .or('approved.is.null,approved.eq.false')
        .order('created_at', { ascending: false })
      if (error) {
        console.error('fetchPendingDrivers error:', error)
        setPendingDrivers([])
        return
      }
      setPendingDrivers(data || [])
    } catch (e) {
      console.error('fetchPendingDrivers', e)
      setPendingDrivers([])
    }
  }, [])

  useEffect(() => {
    fetchPendingUsers()
  }, [fetchPendingUsers])
  useEffect(() => {
    fetchPendingDrivers()
  }, [fetchPendingDrivers])

  const fetchRegisteredPharmacies = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('pharmacies')
        .select('*')
        .order('created_at', { ascending: false })
      if (!error && data?.length > 0) {
        setRegisteredPharmacies(data)
        return
      }
      const { data: usersData } = await supabase
        .from('users')
        .select('id, username, name, phone, pharmacy_name, location, pharmacy_license, created_at')
        .eq('role', 'user')
        .eq('approved', true)
        .order('created_at', { ascending: false })
      setRegisteredPharmacies(usersData || [])
    } catch (e) {
      console.error('fetchRegisteredPharmacies', e)
      setRegisteredPharmacies([])
    }
  }, [])

  const fetchRegisteredRiders = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, username, name, phone, pharmacy_license, created_at')
        .eq('role', 'driver')
        .eq('approved', true)
        .order('created_at', { ascending: false })
      if (error) {
        console.error('fetchRegisteredRiders error:', error)
        setRegisteredRiders([])
        return
      }
      setRegisteredRiders(data || [])
    } catch (e) {
      console.error('fetchRegisteredRiders', e)
      setRegisteredRiders([])
    }
  }, [])

  useEffect(() => {
    fetchRegisteredPharmacies()
  }, [fetchRegisteredPharmacies])
  useEffect(() => {
    fetchRegisteredRiders()
  }, [fetchRegisteredRiders])

  const refreshAdminLists = useCallback(async () => {
    await Promise.all([
      fetchPendingUsers(),
      fetchPendingDrivers(),
      fetchRegisteredPharmacies(),
      fetchRegisteredRiders(),
    ])
  }, [fetchPendingUsers, fetchPendingDrivers, fetchRegisteredPharmacies, fetchRegisteredRiders])

  const fetchMedicines = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('medicines')
        .select('*')
        .order('id', { ascending: true })
      if (!error && data) {
        setMedicines(data.map(mapMedicine))
      }
    } catch (e) {
      console.error('fetchMedicines', e)
    }
  }, [])

  useEffect(() => {
    fetchMedicines()
  }, [fetchMedicines])

  const approveUser = async (username) => {
    const { data: userRow } = await supabase.from('users').select('*').ilike('username', username).single()
    await supabase.from('users').update({ approved: true }).ilike('username', username)

    if (userRow && userRow.role === 'user') {
      try {
        const { data: existing } = await supabase.from('pharmacies').select('id').eq('user_id', userRow.id).maybeSingle()
        if (!existing) {
          await supabase.from('pharmacies').insert({
            user_id: userRow.id,
            username: userRow.username,
            name: userRow.name,
            phone: userRow.phone,
            pharmacy_name: userRow.pharmacy_name,
            location: userRow.location,
            pharmacy_license: userRow.pharmacy_license,
          })
        }
      } catch (e) {
        console.warn('Could not add to pharmacies table:', e)
      }
    }
    await fetchPendingUsers()
    await fetchRegisteredPharmacies()
  }

  const rejectUser = async (username) => {
    await supabase.from('users').delete().eq('username', username)
    await fetchPendingUsers()
  }

  const addMedicine = async (medicine) => {
    const row = {
      name: medicine.name,
      formula: medicine.formula || '',
      price: Number(medicine.price) || 0,
      icon: medicine.icon || '💊',
      status: 'approved',
      pharmacy_name: medicine.pharmacy_name || medicine.pharmacyName || null,
      current_stock: Math.max(0, Number(medicine.current_stock) || 0),
      uploaded_by_username: medicine.uploadedBy || null,
    }
    const { data, error } = await supabase.from('medicines').insert(row).select('*').single()
    if (error) {
      console.error('addMedicine', error)
      return { error }
    }
    await fetchMedicines()
    return { data: mapMedicine(data) }
  }

  const updateMedicine = async (medicineId, updates) => {
    const payload = {}
    if (updates.name != null) payload.name = updates.name
    if (updates.formula != null) payload.formula = updates.formula
    if (updates.price != null) payload.price = Number(updates.price)
    if (updates.icon != null) payload.icon = updates.icon
    if (updates.current_stock != null) payload.current_stock = Math.max(0, Number(updates.current_stock))
    const { error } = await supabase.from('medicines').update(payload).eq('id', medicineId)
    if (error) {
      console.error('updateMedicine', error)
      return { error }
    }
    await fetchMedicines()
    return {}
  }

  const deleteMedicine = async (medicineId) => {
    const { error } = await supabase.from('medicines').delete().eq('id', medicineId)
    if (error) {
      console.error('deleteMedicine', error)
      return { error }
    }
    await fetchMedicines()
    return {}
  }

  const decreaseMedicineStock = async (medicineId, quantity) => {
    const m = medicines.find((x) => x.id === medicineId)
    if (!m) return { error: new Error('Medicine not found') }
    const newStock = Math.max(0, (m.current_stock ?? 0) - quantity)
    return updateMedicine(medicineId, { ...m, current_stock: newStock })
  }

  const addPendingDriver = (driver) => {
    const newDriver = { ...driver, id: Date.now(), status: 'pending', createdAt: new Date().toISOString() }
    setPendingDrivers((prev) => {
      const updated = [...prev, newDriver]
      if (isInitialized) localStorage.setItem('madrush_pendingDrivers', JSON.stringify(updated))
      return updated
    })
  }

  const approveDriver = async (username) => {
    await supabase.from('users').update({ approved: true }).eq('username', username)
    await fetchPendingDrivers()
    await fetchRegisteredRiders()
  }

  const rejectDriver = async (username) => {
    await supabase.from('users').delete().eq('username', username)
    await fetchPendingDrivers()
    await fetchRegisteredRiders()
  }

  const addOrder = async (order) => {
    const orderId = order.id || Date.now()
    const createdAt = order.createdAt || new Date().toISOString()
    const newOrder = {
      id: orderId,
      customerName: order.customerName,
      phone: order.phone,
      address: order.address,
      items: order.items || [],
      subtotal: order.subtotal || 0,
      donation: order.donation || 0,
      deliveryFee: order.deliveryFee || 0,
      total: order.total || 0,
      deliveryOption: order.deliveryOption || '30min',
      status: 'pending',
      driverId: null,
      driverName: null,
      createdAt,
      updatedAt: createdAt,
    }

    const updated = [...pendingOrders, newOrder]
    savePendingOrdersToStorage(updated)
    setPendingOrders(updated)
  }

  const acceptOrderByRider = async (orderId, driverId, driverName) => {
    const oid = Number(orderId)
    const order = pendingOrders.find((o) => Number(o.id) === oid)
    if (!order) {
      alert('Order not found. It may have been accepted already.')
      return
    }

    try {
      for (const item of order.items || []) {
        await decreaseMedicineStock(item.id, item.quantity || 1)
      }

      const { error: orderError } = await supabase.from('orders').insert({
        id: order.id,
        customer_name: order.customerName,
        phone: order.phone,
        address: order.address,
        subtotal: order.subtotal || 0,
        donation: order.donation || 0,
        delivery_fee: order.deliveryFee || 0,
        total: order.total || 0,
        delivery_option: order.deliveryOption || '30min',
        status: 'accepted',
        driver_id: driverId != null ? Number(driverId) : null,
        driver_name: driverName || null,
        created_at: order.createdAt || new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })

      if (orderError) {
        console.error('orders insert error on accept:', orderError)
        alert('Failed to accept order: ' + (orderError.message || 'Database error'))
        return
      }

      if (order.items?.length) {
        const itemsRow = order.items.map((it) => ({
          order_id: order.id,
          medicine_id: it.id,
          medicine_name: it.name,
          formula: it.formula || '',
          icon: it.icon || '💊',
          quantity: it.quantity || 1,
          price: Number(it.price) || 0,
          pharmacy_name: it.pharmacy_name || it.pharmacyName || null,
          uploaded_by_username: it.uploadedBy || it.uploaded_by_username || null,
        }))
        const { error: itemsError } = await supabase.from('order_items').insert(itemsRow)
        if (itemsError) console.error('order_items insert error on accept:', itemsError)
      }

      if ((order.donation || 0) > 0) {
        const { error: donError } = await supabase.from('donations').insert({
          order_id: order.id,
          amount: Number(order.donation) || 0,
          customer_name: order.customerName,
          customer_phone: order.phone,
        })
        if (donError) console.error('donations insert error:', donError)
      }

      const remaining = pendingOrders.filter((o) => Number(o.id) !== oid)
      savePendingOrdersToStorage(remaining)
      setPendingOrders(remaining)
      await fetchOrders()
    } catch (err) {
      console.error('acceptOrderByRider:', err)
      alert('Failed to accept order. Please try again.')
    }
  }

  const updateOrderStatus = async (orderId, status, driverId = null, driverName = null) => {
    const { error } = await supabase
      .from('orders')
      .update({
        status,
        driver_id: driverId,
        driver_name: driverName,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)

    if (error) {
      console.error('orders update error:', error)
      return
    }

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o
        const next = { ...o, status, updatedAt: new Date().toISOString() }
        if (driverId != null) next.driverId = driverId
        if (driverName != null) next.driverName = driverName
        return next
      }),
    )
  }

  const fetchDonations = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .order('created_at', { ascending: false })
      if (!error) setDonations(data || [])
      else setDonations([])
    } catch (e) {
      console.error('fetchDonations', e)
      setDonations([])
    }
  }, [])

  useEffect(() => {
    fetchDonations()
  }, [fetchDonations])

  const trackOrderById = useCallback(async (orderId) => {
    const oid = Number(orderId)
    if (!oid) return null
    const pending = pendingOrders.find((o) => Number(o.id) === oid)
    if (pending) return { ...pending, source: 'pending' }
    const { data, error } = await supabase.from('orders').select('*').eq('id', oid).single()
    if (error || !data) return null
    const { data: itemsRows } = await supabase.from('order_items').select('*').eq('order_id', oid)
    const items = (itemsRows || []).map((it) => ({
      id: it.medicine_id,
      name: it.medicine_name,
      formula: it.formula || '',
      icon: it.icon || '💊',
      price: Number(it.price) || 0,
      quantity: Number(it.quantity) || 1,
    }))
    return {
      id: data.id,
      customerName: data.customer_name,
      phone: data.phone,
      address: data.address,
      items,
      subtotal: Number(data.subtotal) || 0,
      donation: Number(data.donation) || 0,
      deliveryFee: Number(data.delivery_fee) || 0,
      total: Number(data.total) || 0,
      deliveryOption: data.delivery_option || '30min',
      status: data.status || 'pending',
      driverId: data.driver_id,
      driverName: data.driver_name,
      createdAt: data.created_at,
      source: 'db',
    }
  }, [pendingOrders])

  const fetchPharmacyAnalytics = async (pharmacyUsername, pharmacyName = '') => {
    try {
      if (!pharmacyUsername && !pharmacyName) return null

      let allItems = []
      if (pharmacyUsername) {
        const { data, error } = await supabase
          .from('order_items')
          .select('order_id, medicine_id, medicine_name, icon, quantity, price')
          .ilike('uploaded_by_username', pharmacyUsername)
        if (error) {
          console.error('fetchPharmacyAnalytics items error:', error)
          return { totalOrders: 0, totalUnits: 0, totalRevenue: 0, topMedicines: [] }
        }
        allItems = data || []
      }
      if (allItems.length === 0 && pharmacyName) {
        const { data, error } = await supabase
          .from('order_items')
          .select('order_id, medicine_id, medicine_name, icon, quantity, price')
          .ilike('pharmacy_name', pharmacyName)
        if (!error && data?.length) allItems = data
      }
      if (allItems.length === 0) {
        return {
          totalOrders: 0,
          totalUnits: 0,
          totalRevenue: 0,
          topMedicines: [],
        }
      }

      const orderIds = Array.from(new Set(allItems.map((x) => x.order_id))).filter(Boolean)
      const { data: ordersRows, error: ordersError } = await supabase
        .from('orders')
        .select('id, status')
        .in('id', orderIds)

      if (ordersError) {
        console.error('fetchPharmacyAnalytics orders error:', ordersError)
        return null
      }

      const statusByOrderId = new Map((ordersRows || []).map((o) => [o.id, o.status]))
      const deliveredItems = allItems.filter((it) => statusByOrderId.get(it.order_id) === 'delivered')

      const totalUnits = deliveredItems.reduce((sum, it) => sum + Number(it.quantity || 0), 0)
      const totalRevenue = deliveredItems.reduce(
        (sum, it) => sum + Number(it.quantity || 0) * Number(it.price || 0),
        0,
      )
      const deliveredOrderIds = Array.from(new Set(deliveredItems.map((x) => x.order_id)))

      const byMedicine = new Map()
      for (const it of deliveredItems) {
        const key = it.medicine_id ?? it.medicine_name
        const prev = byMedicine.get(key) || {
          medicine_id: it.medicine_id,
          medicine_name: it.medicine_name,
          icon: it.icon,
          units: 0,
          revenue: 0,
        }
        prev.units += Number(it.quantity || 0)
        prev.revenue += Number(it.quantity || 0) * Number(it.price || 0)
        byMedicine.set(key, prev)
      }

      const topMedicines = Array.from(byMedicine.values())
        .sort((a, b) => b.units - a.units)
        .slice(0, 5)

      return {
        totalOrders: deliveredOrderIds.length,
        totalUnits,
        totalRevenue,
        topMedicines,
      }
    } catch (e) {
      console.error('fetchPharmacyAnalytics error:', e)
      return null
    }
  }

  return (
    <AppContext.Provider
      value={{
      pendingUsers,
      medicines,
      pendingDrivers,
        registeredPharmacies,
        registeredRiders,
      orders,
        pendingOrders,
        donations,
        fetchDonations,
      approveUser,
      rejectUser,
      addMedicine,
      updateMedicine,
      deleteMedicine,
        fetchMedicines,
      approveDriver,
      rejectDriver,
      addOrder,
        acceptOrderByRider,
        updateOrderStatus,
        fetchPharmacyAnalytics,
        trackOrderById,
        refreshAdminLists,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
