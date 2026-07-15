import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [totals, setTotals] = useState({ subtotal: 0, shipping: 0, tax: 0, discount: 0, total: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [] });
      setTotals({ subtotal: 0, shipping: 0, tax: 0, discount: 0, total: 0 });
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.get('/cart');
      setCart(data.cart);
      setTotals(data.totals);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (payload) => {
    const { data } = await api.post('/cart', payload);
    setCart(data.cart);
    setTotals(data.totals);
    toast.success('Added to cart');
  };

  const updateItem = async (itemId, quantity) => {
    const { data } = await api.patch(`/cart/${itemId}`, { quantity });
    setCart(data.cart);
    setTotals(data.totals);
  };

  const removeItem = async (itemId) => {
    const { data } = await api.delete(`/cart/${itemId}`);
    setCart(data.cart);
    setTotals(data.totals);
    toast.success('Removed from cart');
  };

  const saveForLater = async (itemId) => {
    const { data } = await api.patch(`/cart/${itemId}/save-for-later`);
    setCart(data.cart);
    setTotals(data.totals);
  };

  const moveToCart = async (itemId) => {
    const { data } = await api.patch(`/cart/${itemId}/move-to-cart`);
    setCart(data.cart);
    setTotals(data.totals);
  };

  const activeCount = cart.items?.filter((item) => !item.savedForLater).length || 0;

  const value = useMemo(
    () => ({
      cart,
      totals,
      loading,
      activeCount,
      refreshCart,
      addToCart,
      updateItem,
      removeItem,
      saveForLater,
      moveToCart
    }),
    [cart, totals, loading, activeCount, refreshCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
