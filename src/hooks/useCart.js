<<<<<<< HEAD
import { useContext } from 'react'
import { CartContext } from '../context/cart-context.js'

// Custom hook for reading the cart. It also gives a clear error if the provider is missing.
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return context
}
=======
import { useContext } from 'react';
import { CartContext } from '../context/cart-context';

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
