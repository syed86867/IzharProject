import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const STORAGE_KEY = 'madrush_app_store'

export const useAppStore = create(
  persist(
    (set) => ({
      // Favorites: medicine IDs and pharmacy IDs (for future use)
      favoriteMedicineIds: [],
      favoritePharmacyIds: [],

      toggleFavoriteMedicine: (id) =>
        set((state) => {
          const has = state.favoriteMedicineIds.includes(id)
          return {
            favoriteMedicineIds: has
              ? state.favoriteMedicineIds.filter((x) => x !== id)
              : [...state.favoriteMedicineIds, id],
          }
        }),

      toggleFavoritePharmacy: (id) =>
        set((state) => {
          const has = state.favoritePharmacyIds.includes(id)
          return {
            favoritePharmacyIds: has
              ? state.favoritePharmacyIds.filter((x) => x !== id)
              : [...state.favoritePharmacyIds, id],
          }
        }),

      // Emergency mode: high-contrast red/orange UI, prioritizes fast delivery
      emergencyMode: false,
      setEmergencyMode: (value) => set({ emergencyMode: !!value }),
      toggleEmergencyMode: () => set((s) => ({ emergencyMode: !s.emergencyMode })),

      // Cart: items are { id, name, price, quantity, ...medicineFields }
      cart: [],
      addToCart: (medicine, quantity = 1) =>
        set((state) => {
          const existing = state.cart.find((x) => x.id === medicine.id)
          const qty = Math.max(1, quantity)
          if (existing) {
            return {
              cart: state.cart.map((x) =>
                x.id === medicine.id ? { ...x, quantity: x.quantity + qty } : x
              ),
            }
          }
          return { cart: [...state.cart, { ...medicine, quantity: qty }] }
        }),
      removeFromCart: (medicineId) =>
        set((state) => ({ cart: state.cart.filter((x) => x.id !== medicineId) })),
      updateCartQuantity: (medicineId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((x) => x.id !== medicineId) }
          }
          return {
            cart: state.cart.map((x) =>
              x.id === medicineId ? { ...x, quantity } : x
            ),
          }
        }),
      clearCart: () => set({ cart: [] }),
    }),
    { name: STORAGE_KEY }
  )
)
