import { procent } from '@/constants/constants'

export const cartSum = (arr) => {
  const total = Math.round(
    arr.reduce((sum, currItem) => sum + currItem.price, 0) * ((100 + procent) / 100),
  )
  const procentSum = Math.round((total * procent) / (100 + procent))
  return { total, procentSum }
}

export const getCartFromLocalStorage = () => JSON.parse(localStorage.getItem('cartItems'))

export const setCartItems = (cart) => localStorage.setItem('cartItems', JSON.stringify(cart.value))
