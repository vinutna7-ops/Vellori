import { useCartContext } from '@/context/CartContext'
import type { Product, Color } from '@/lib/types'

export function useCart() {
  const { items, isOpen, dispatch, total, itemCount } = useCartContext()

  function addItem(product: Product, size: string, color: Color) {
    dispatch({ type: 'ADD_ITEM', product, size, color })
  }

  function removeItem(productId: string, size: string) {
    dispatch({ type: 'REMOVE_ITEM', productId, size })
  }

  function updateQuantity(productId: string, size: string, quantity: number) {
    if (quantity <= 0) return removeItem(productId, size)
    dispatch({ type: 'UPDATE_QUANTITY', productId, size, quantity })
  }

  function toggleDrawer() { dispatch({ type: 'TOGGLE_DRAWER' }) }
  function closeDrawer() { dispatch({ type: 'CLOSE_DRAWER' }) }
  function clearCart() { dispatch({ type: 'CLEAR_CART' }) }

  return { items, isOpen, total, itemCount, addItem, removeItem, updateQuantity, toggleDrawer, closeDrawer, clearCart }
}
