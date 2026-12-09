import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cart, cartCount, cartTotal, clearCart } = useCart();

  const shipping = cartTotal >= 500 || cartTotal === 0 ? 0 : 15;
  const tax = Number((cartTotal * 0.08).toFixed(2));
  const grandTotal = Number((cartTotal + shipping + tax).toFixed(2));

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto bg-gray-900 p-8 sm:p-10 rounded-3xl border border-gray-800 shadow-2xl">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 text-orange-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-white mb-2">
            Your Cart is Empty
          </h2>
          <p className="text-gray-400 mb-6">
            Explore our catalog and add high-performance gear to your cart.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition duration-200 shadow-lg shadow-orange-600/25"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">
            Shopping <span className="text-orange-400">Cart</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-sm font-semibold transition cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-orange-400 transition pt-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl h-fit">
          <h2 className="text-xl font-bold text-white mb-5 pb-4 border-b border-gray-800">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal</span>
              <span className="font-semibold text-white">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Shipping</span>
              <span className="font-semibold text-emerald-400">
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Estimated Tax (8%)</span>
              <span className="font-semibold text-white">
                ${tax.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center mt-5 pt-5 border-t border-gray-800 mb-6">
            <span className="text-base font-bold text-white">Total</span>
            <span className="text-2xl font-extrabold text-orange-400">
              ${grandTotal.toFixed(2)}
            </span>
          </div>

          <Link
            to="/checkout"
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition duration-200 shadow-lg shadow-orange-600/25"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;