import Coupon from '../models/Coupon.js';

export const calculateTotals = async (cartItems, couponCode = '') => {
  const activeItems = cartItems.filter((item) => !item.savedForLater);
  const subtotal = activeItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 199;
  const tax = Math.round(subtotal * 0.18);
  let discount = 0;
  let coupon = null;

  if (couponCode) {
    coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), active: true });
    const now = new Date();
    const isValid =
      coupon &&
      subtotal >= coupon.minimumCart &&
      (!coupon.validFrom || coupon.validFrom <= now) &&
      (!coupon.validUntil || coupon.validUntil >= now) &&
      (!coupon.usageLimit || coupon.usedCount < coupon.usageLimit);

    if (isValid) {
      discount =
        coupon.type === 'percentage'
          ? Math.round((subtotal * coupon.value) / 100)
          : coupon.value;

      if (coupon.maxDiscount) {
        discount = Math.min(discount, coupon.maxDiscount);
      }
    } else {
      coupon = null;
    }
  }

  return {
    subtotal,
    shipping,
    tax,
    discount,
    coupon,
    total: Math.max(subtotal + shipping + tax - discount, 0)
  };
};
