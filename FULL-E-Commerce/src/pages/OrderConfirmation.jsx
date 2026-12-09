import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Package,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const OrderConfirmation = () => {
  const location = useLocation();
  const { lastOrder } = useCart();

  const order = location.state?.order || lastOrder;

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">
          <ShoppingBag className="w-12 h-12 text-orange-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">
            No Recent Order Found
          </h2>
          <p className="text-gray-400 mb-6">
            Start shopping to place a new order in WDM STORE.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition"
          >
            <span>Browse Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto bg-gray-900 p-6 sm:p-10 rounded-3xl border border-gray-800 shadow-2xl">
        <div className="text-center mb-8">
          <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-white mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-400">
            Thank you,{' '}
            <span className="text-white font-semibold">
              {order.customer.fullName}
            </span>
            . Your order has been received.
          </p>
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-sm">
            <Package className="w-4 h-4 text-orange-400" />
            <span className="text-gray-400">Order ID:</span>
            <span className="font-mono font-bold text-orange-400">
              {order.orderId}
            </span>
          </div>
        </div>

        <div className="bg-gray-800/60 p-5 rounded-2xl border border-gray-700/70 mb-6 text-sm space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
            Shipping To
          </p>
          <p className="font-semibold text-white">{order.customer.fullName}</p>
          <p className="text-gray-300">{order.customer.email}</p>
          <p className="text-gray-300">
            {order.customer.address}, {order.customer.city}{' '}
            {order.customer.postalCode}
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Items Ordered
          </p>
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center py-2 border-b border-gray-800 text-sm"
            >
              <div>
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
              </div>
              <span className="font-bold text-white">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-2 text-sm pt-2 border-t border-gray-800 mb-8">
          <div className="flex justify-between text-gray-300">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-300">
            <span>Shipping</span>
            <span>
              {order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between text-gray-300">
            <span>Tax</span>
            <span>${order.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-extrabold text-white pt-2 border-t border-gray-800">
            <span>Total Paid</span>
            <span className="text-orange-400">${order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition duration-200 shadow-lg shadow-orange-600/25"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;