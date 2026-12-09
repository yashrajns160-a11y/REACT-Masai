import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FALLBACK_IMAGE } from '../data/product';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-gray-900 rounded-2xl border border-gray-800 shadow-lg">
      <div className="flex items-center gap-4">
        <Link
          to={`/product/${item.id}`}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gray-800 shrink-0 border border-gray-700"
        >
          <img
            src={item.image}
            alt={item.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover"
          />
        </Link>

        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
            {item.category}
          </span>
          <Link to={`/product/${item.id}`}>
            <h3 className="text-base sm:text-lg font-bold text-white hover:text-orange-400 transition duration-200">
              {item.name}
            </h3>
          </Link>
          <p className="text-sm text-gray-400 mt-1">
            ${item.price.toFixed(2)} each
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
        <div className="flex items-center bg-gray-800 rounded-xl border border-gray-700">
          <button
            type="button"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="p-2.5 text-gray-300 hover:text-white transition cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-3 text-sm font-bold text-white min-w-8 text-center">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            aria-label={`Increase quantity of ${item.name}`}
            className="p-2.5 text-gray-300 hover:text-white transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="text-right min-w-24">
          <p className="text-lg font-extrabold text-white">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          aria-label={`Remove ${item.name} from cart`}
          className="p-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 transition duration-200 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;