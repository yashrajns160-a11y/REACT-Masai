import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FALLBACK_IMAGE } from '../data/product';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="group bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden shadow-xl hover:border-orange-500/50 hover:shadow-orange-950/30 transition duration-300 flex flex-col">
      <Link
        to={`/product/${product.id}`}
        className="relative block overflow-hidden bg-gray-800 aspect-[4/3]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-950/85 text-orange-400 border border-orange-500/30 backdrop-blur-sm">
          {product.category}
        </span>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1 text-amber-400 text-sm font-medium">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-gray-500 text-xs">({product.reviews})</span>
          </div>
          <span className="text-xs font-medium text-emerald-400">
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition duration-200 line-clamp-1 mb-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-400 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        <div className="pt-4 border-t border-gray-800 flex items-center justify-between gap-3">
          <span className="text-2xl font-extrabold text-white">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/20'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;