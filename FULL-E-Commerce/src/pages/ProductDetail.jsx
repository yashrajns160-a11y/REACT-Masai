import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FALLBACK_IMAGE } from '../data/product';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-3">
            Product Not Found
          </h2>
          <p className="text-gray-400 mb-6">
            The product you are looking for does not exist or may have been
            removed.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-orange-400 transition mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Products</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-gray-900 p-6 sm:p-8 rounded-3xl border border-gray-800 shadow-2xl">
        <div className="rounded-2xl overflow-hidden bg-gray-800 border border-gray-700 aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-500/15 text-orange-400 border border-orange-500/30">
                {product.category}
              </span>
              <span className="text-sm font-semibold text-emerald-400">
                {product.inStock ? 'In Stock & Ready to Ship' : 'Out of Stock'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 text-amber-400 mb-5">
              <Star className="w-5 h-5 fill-amber-400" />
              <span className="font-bold text-white">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-sm text-gray-400">
                ({product.reviews} verified reviews)
              </span>
            </div>

            <p className="text-3xl font-extrabold text-orange-400 mb-6">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-gray-300 leading-relaxed mb-6">
              {product.description}
            </p>

            {product.specs && product.specs.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Key Specifications
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2 text-sm text-gray-200 bg-gray-800/80 px-3.5 py-2.5 rounded-xl border border-gray-700/70"
                    >
                      <Check className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-6 border-t border-gray-800">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center bg-gray-800 rounded-xl border border-gray-700">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-gray-300 hover:text-white cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-bold text-white min-w-10 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-3 text-gray-300 hover:text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 min-w-44 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold transition duration-200 cursor-pointer disabled:opacity-50 ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/25'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="px-6 py-3.5 rounded-xl font-bold bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 transition duration-200 cursor-pointer disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Free express shipping on orders over $500</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                <span>2-year WDM Store hardware warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;