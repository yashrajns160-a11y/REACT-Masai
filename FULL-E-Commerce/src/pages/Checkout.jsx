import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Lock, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, placeOrder } = useCart();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card',
  });
  const [error, setError] = useState('');

  const shipping = cartTotal >= 500 || cartTotal === 0 ? 0 : 15;
  const tax = Number((cartTotal * 0.08).toFixed(2));
  const total = Number((cartTotal + shipping + tax).toFixed(2));

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-2">
            No Items to Checkout
          </h2>
          <p className="text-gray-400 mb-6">
            Add at least one item to your cart before proceeding to checkout.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, address, city, postalCode } = formData;
    if (
      !fullName.trim() ||
      !email.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setError('Please complete all required shipping fields.');
      return;
    }

    const order = placeOrder(formData);
    navigate('/order-confirmation', { state: { order } });
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-8">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-orange-400 transition mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Cart</span>
      </Link>

      <h1 className="text-3xl font-extrabold text-white mb-8">
        Secure <span className="text-orange-400">Checkout</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-800 shadow-xl space-y-6"
        >
          <div className="flex items-center gap-2 text-lg font-bold text-white pb-3 border-b border-gray-800">
            <Truck className="w-5 h-5 text-orange-400" />
            <h2>Shipping Information</h2>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-sm font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Alex Mercer"
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@example.com"
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Street Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="742 Evergreen Terrace"
              className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                City
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="San Francisco"
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Postal Code
              </label>
              <input
                type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="94107"
                className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div className="pt-4">
            <div className="flex items-center gap-2 text-lg font-bold text-white pb-3 border-b border-gray-800 mb-4">
              <CreditCard className="w-5 h-5 text-orange-400" />
              <h2>Payment Method</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  formData.paymentMethod === 'card'
                    ? 'bg-orange-500/10 border-orange-500 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={handleChange}
                  className="accent-orange-500"
                />
                <span className="font-semibold">Credit / Debit Card</span>
              </label>

              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  formData.paymentMethod === 'cod'
                    ? 'bg-orange-500/10 border-orange-500 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={formData.paymentMethod === 'cod'}
                  onChange={handleChange}
                  className="accent-orange-500"
                />
                <span className="font-semibold">Cash on Delivery</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-lg transition duration-200 shadow-lg shadow-orange-600/25 cursor-pointer"
          >
            <Lock className="w-5 h-5" />
            <span>Place Order (${total.toFixed(2)})</span>
          </button>
        </form>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl h-fit">
          <h2 className="text-xl font-bold text-white mb-4 pb-3 border-b border-gray-800">
            Items ({cart.length})
          </h2>

          <div className="space-y-3 mb-5 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-start gap-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                </div>
                <span className="font-semibold text-gray-200">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 text-sm pt-4 border-t border-gray-800">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Shipping</span>
              <span className="text-emerald-400">
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-800 text-base font-extrabold text-white">
              <span>Total</span>
              <span className="text-2xl text-orange-400">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
            <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
            <span>Encrypted demo checkout — no real payment is charged.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;