import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import { useAuth } from './AuthContext.jsx';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState({ items: [] });

  const refreshWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist({ items: [] });
      return;
    }

    try {
      const { data } = await api.get('/wishlist');
      setWishlist(data.wishlist);
    } catch (error) {
      toast.error(error.message);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const addToWishlist = async (productId) => {
    const { data } = await api.post('/wishlist', { productId });
    setWishlist(data.wishlist);
    toast.success('Saved to wishlist');
  };

  const removeFromWishlist = async (productId) => {
    const { data } = await api.delete(`/wishlist/${productId}`);
    setWishlist(data.wishlist);
    toast.success('Removed from wishlist');
  };

  const isWishlisted = (productId) =>
    wishlist.items?.some((item) => item.product?._id === productId || item.product === productId);

  const value = useMemo(
    () => ({
      wishlist,
      count: wishlist.items?.length || 0,
      refreshWishlist,
      addToWishlist,
      removeFromWishlist,
      isWishlisted
    }),
    [wishlist, refreshWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => useContext(WishlistContext);
