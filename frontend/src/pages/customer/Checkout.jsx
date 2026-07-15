import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios.js';
import Button from '../../components/common/Button.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { formatCurrency } from '../../utils/formatters.js';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, totals } = useCart();

  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postalCode: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');

  const [upiPaid, setUpiPaid] = useState(false);

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const [orderSuccess, setOrderSuccess] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!address.fullName || !address.line1 || !address.city || !address.state || !address.postalCode) {
      setError('Please complete the required shipping address fields.');
      return;
    }

    if (paymentMethod === 'upi' && !upiPaid) {
  setError('Please confirm UPI payment first.');
  return;
}

if (
  (paymentMethod === 'credit-card' ||
    paymentMethod === 'debit-card') &&
  (
    !cardDetails.cardNumber ||
    !cardDetails.cardName ||
    !cardDetails.expiry ||
    !cardDetails.cvv
  )
) {
  setError('Please complete card details.');
  return;
}

    setLoading(true);
    try {
      

      let paymentResult =
  paymentMethod === 'cod'
    ? {
        status: 'pending',
        provider: 'cod',
        transactionId: `COD-${Date.now()}`
      }
    : {
        status: 'paid',
        provider: paymentMethod,
        transactionId: `VEL-${Date.now()}`
      };

      await api.post('/orders', {
        shippingAddress: address,
        paymentMethod,
        paymentResult
      });
      setOrderSuccess({
  orderId: Math.floor(
    100000 + Math.random() * 900000
  ),
  method: paymentMethod,
  amount: totals.total
});
    } catch (err) {
      const message = err.message || 'Unable to complete checkout';
      setError(message);
} finally {
  setLoading(false);
}
  };

  if (orderSuccess) {
  return (
    <section className="container-shell py-20">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-soft">

        <h1 className="text-4xl font-bold text-green-600">
          🎉 Order Confirmed
        </h1>

        <p className="mt-5">
          Order ID:
          VEL-{orderSuccess.orderId}
        </p>

        <p>
  Payment Method:
  {
    orderSuccess.method === 'cod'
      ? 'Cash On Delivery'
      : orderSuccess.method === 'upi'
      ? 'UPI'
      : orderSuccess.method === 'credit-card'
      ? 'Credit Card'
      : 'Debit Card'
  }
</p>

        <p>
          Amount:
          {formatCurrency(orderSuccess.amount)}
        </p>

        <p className="mt-4">
          Estimated Delivery:
          2-4 Business Days
        </p>

        <Button
          className="mt-6"
          onClick={() => navigate('/profile')}
        >
          View Orders
        </Button>

      </div>
    </section>
  );
}

  return (

    <section className="container-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <form className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900" onSubmit={handleSubmit}>
          <h1 className="text-3xl font-extrabold text-ink dark:text-white">Checkout</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
  Enter your shipping address and choose your preferred payment method.
</p>

          {error && <p className="mt-6 rounded-lg bg-coral/10 px-4 py-3 text-sm text-coral">{error}</p>}

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Full name
              <input
                required
                value={address.fullName}
                onChange={(event) => setAddress((current) => ({ ...current, fullName: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Phone
              <input
                required
                value={address.phone}
                onChange={(event) => setAddress((current) => ({ ...current, phone: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 sm:col-span-2">
              Address line 1
              <input
                required
                value={address.line1}
                onChange={(event) => setAddress((current) => ({ ...current, line1: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 sm:col-span-2">
              Address line 2
              <input
                value={address.line2}
                onChange={(event) => setAddress((current) => ({ ...current, line2: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
              City
              <input
                required
                value={address.city}
                onChange={(event) => setAddress((current) => ({ ...current, city: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
              State
              <input
                required
                value={address.state}
                onChange={(event) => setAddress((current) => ({ ...current, state: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Postal code
              <input
                required
                value={address.postalCode}
                onChange={(event) => setAddress((current) => ({ ...current, postalCode: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4">
  <p className="text-sm font-semibold">
    Payment Method
  </p>

  <div className="mt-4 space-y-3">

    <label>
      <input
        type="radio"
        value="cod"
        checked={paymentMethod === 'cod'}
        onChange={() => setPaymentMethod('cod')}
      />
      <span className="ml-2">Cash On Delivery</span>
    </label>

    <label>
      <input
        type="radio"
        value="upi"
        checked={paymentMethod === 'upi'}
        onChange={() => setPaymentMethod('upi')}
      />
      <span className="ml-2">UPI Payment</span>
    </label>

    <label>
      <input
        type="radio"
        value="credit-card"
        checked={paymentMethod === 'credit-card'}
        onChange={() => setPaymentMethod('credit-card')}
      />
      <span className="ml-2">Credit Card</span>
    </label>

    <label>
      <input
        type="radio"
        value="debit-card"
        checked={paymentMethod === 'debit-card'}
        onChange={() => setPaymentMethod('debit-card')}
      />
      <span className="ml-2">Debit Card</span>
    </label>

  </div>

  {paymentMethod === 'upi' && (
    <div className="mt-5 rounded-xl border p-4">
      <img
        src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=arshiyasaini@paytm"
        alt="UPI QR"
        className="mx-auto"
      />

      <p className="mt-3 text-center">
        UPI ID: velora@upi
      </p>

      <label className="mt-3 flex items-center gap-2">
        <input
          type="checkbox"
          checked={upiPaid}
          onChange={(e) =>
            setUpiPaid(e.target.checked)
          }
        />
        I have completed payment
      </label>
    </div>
  )}

  {(paymentMethod === 'credit-card' ||
    paymentMethod === 'debit-card') && (
    <div className="mt-5 space-y-3">

      <input
        placeholder="Card Number"
        value={cardDetails.cardNumber}
        onChange={(e) =>
          setCardDetails({
            ...cardDetails,
            cardNumber: e.target.value
          })
        }
        className="w-full rounded-xl border p-3"
      />

      <input
        placeholder="Card Holder Name"
        value={cardDetails.cardName}
        onChange={(e) =>
          setCardDetails({
            ...cardDetails,
            cardName: e.target.value
          })
        }
        className="w-full rounded-xl border p-3"
      />

      <div className="grid grid-cols-2 gap-3">

        <input
          placeholder="MM/YY"
          value={cardDetails.expiry}
          onChange={(e) =>
            setCardDetails({
              ...cardDetails,
              expiry: e.target.value
            })
          }
          className="rounded-xl border p-3"
        />

        <input
          placeholder="CVV"
          value={cardDetails.cvv}
          onChange={(e) =>
            setCardDetails({
              ...cardDetails,
              cvv: e.target.value
            })
          }
          className="rounded-xl border p-3"
        />

      </div>

    </div>
  )}
</div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button type="submit" size="lg" disabled={loading}>
              {loading ? 'Placing order…' : 'Place order'}
            </Button>
            <Button variant="secondary" onClick={() => navigate('/cart')} type="button">
              Back to cart
            </Button>
          </div>
        </form>

        <aside className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-white">Order summary</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between font-semibold"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(totals.shipping)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>{formatCurrency(totals.tax)}</span></div>
            <div className="flex justify-between"><span>Discount</span><span>-{formatCurrency(totals.discount)}</span></div>
            <div className="flex justify-between text-base font-bold text-ink dark:text-white"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Checkout;
