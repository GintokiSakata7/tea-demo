import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { WHATSAPP_NUMBER } from './data'

const StoreContext = createContext(null)

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readJSON('majin_tea_basket', []))
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem('majin_tea_basket', JSON.stringify(cart))
    } catch {
      // Ignore storage quota errors
    }
  }, [cart])

  const notify = (message) => {
    setToast(message)
    window.clearTimeout(window.__majinToastTimer)
    window.__majinToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  const addToCart = (item) => {
    setCart((current) => {
      const existing = current.find((row) => row.id === item.id)
      if (existing) {
        return current.map((row) =>
          row.id === item.id ? { ...row, quantity: row.quantity + (item.quantity || 1) } : row
        )
      }
      return [...current, { ...item, quantity: item.quantity || 1 }]
    })
    notify(`Added "${item.name}" to your franchise enquiry basket`)
  }

  const updateQuantity = (id, quantity) => {
    setCart((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, Number(quantity) || 1) } : item))
    )
  }

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  const clearCart = () => setCart([])

  const whatsappUrl = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toast,
      notify,
      whatsappUrl,
    }),
    [cart, toast]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
